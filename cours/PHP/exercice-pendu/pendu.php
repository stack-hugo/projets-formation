<?php
session_start();

// Fonction pour enlever les accents d'une lettre ou d'un mot
function enleverAccents($texte) {
    return str_replace(
        ['é','è','ê','ë','à','â','ä','ù','û','ü','î','ï','ô','ö','ç'],
        ['e','e','e','e','a','a','a','u','u','u','i','i','o','o','c'],
        $texte
    );
}

// Fonction pour normaliser (minuscules + sans accents)
function normaliser($texte) {
    return strtolower(enleverAccents(trim($texte)));
}

// Nombre de chances
define('NBR_CHANCE', 6);

// Liste des mots mystères du fichier prof
$motsMysteres = file(__DIR__ . "/liste_francais simplifié utf8.txt", FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);

// Initialisation de la partie
if (!isset($_SESSION['motMystere'])) {
    $_SESSION['motMystere'] = strtolower(trim($motsMysteres[array_rand($motsMysteres)]));
    $_SESSION['nbErreur'] = 0;
    $_SESSION['lettresTrouvees'] = [];
    $_SESSION['message'] = '';

    // mémoriser toutes les lettres/mots tentés pour pouvoir les afficher et éviter les doublons
    $_SESSION['lettresProposees'] = [];
    $_SESSION['motsProposes'] = [];
    unset($_SESSION['scoreEnregistre']);
}

// Réinitialisation
if (isset($_POST['reset'])) {
    session_unset();
    header("Location: " . $_SERVER['PHP_SELF']);
    exit;
}

// Récupération des données
$motMystere = $_SESSION['motMystere'];
$nbErreur = $_SESSION['nbErreur'];
$lettresTrouvees = $_SESSION['lettresTrouvees'];
$message = $_SESSION['message'];

//securise le code en s'assurant que les variables de session sont bien initialisées et du bon type avant de les utiliser
if (!isset($_SESSION['lettresProposees']) || !is_array($_SESSION['lettresProposees'])) {
    $_SESSION['lettresProposees'] = [];
}
if (!isset($_SESSION['motsProposes']) || !is_array($_SESSION['motsProposes'])) {
    $_SESSION['motsProposes'] = [];
}

// Maintenant on peut les utiliser en toute sécurité
$lettresProposees = $_SESSION['lettresProposees'];
$motsProposes = $_SESSION['motsProposes'];


$lettresProposees = $_SESSION['lettresProposees']; 
$motsProposes = $_SESSION['motsProposes'];         

$lettreProposee = '';
$lettreEstBonne = null;

// Traitement de la lettre proposée
if (isset($_POST['lettre']) && trim($_POST['lettre']) !== '') {

    // on prend la première lettre proposée, en la normalisant (minuscules + sans accents)
    $lettreProposee = trim($_POST['lettre']);
    $lettreProposee = mb_substr($lettreProposee, 0, 1, 'UTF-8');

    $lettreNorm = normaliser($lettreProposee); 
    $motNorm = normaliser($motMystere);

    // si la lettre a déjà été proposée, pas de erreur en plus,juste un message lettre dejà proposée
    if (in_array($lettreNorm, $lettresProposees)) {
        $message = "Lettre déjà proposée";
    } else {
        $lettresProposees[] = $lettreNorm;

        if (strpos($motNorm, $lettreNorm) !== false) {

            //coupe le mot mystère en lettres (en tenant compte des caractères spéciaux)
            foreach (preg_split('//u', $motMystere, -1, PREG_SPLIT_NO_EMPTY) as $lettre) {
                if (normaliser($lettre) === $lettreNorm && !in_array($lettre, $lettresTrouvees)) {
                    $lettresTrouvees[] = $lettre;
                }
            }

//message qui indique que la lettre proposée est bonne ou mauvaise et qui s'affiche après chaque proposition
            $message = "Bonne lettre";
        } else {
            $nbErreur++;
            $message = "Mauvaise lettre";
        }
    }

// Mise à jour des données de session
    $_SESSION['nbErreur'] = $nbErreur;
    $_SESSION['lettresTrouvees'] = $lettresTrouvees;
    $_SESSION['lettresProposees'] = $lettresProposees;
    $_SESSION['message'] = $message;
}

// Traitement du mot proposé
if (isset($_POST['mot']) && trim($_POST['mot']) !== '') {

    $motProposeBrut = trim($_POST['mot']);
    $motProposeNorm = normaliser($motProposeBrut);
    $motMystereNorm = normaliser($motMystere);

    // si le mot a déjà été proposé, pas d'erreur en plus, juste un message mot déjà proposé
    if (in_array($motProposeNorm, $motsProposes)) {
        $message = "Mot déjà proposé";
    } else {
        $motsProposes[] = $motProposeNorm;

        if ($motProposeNorm === $motMystereNorm) {

            // Révéler tout le mot (avec accents)
            $lettresTrouvees = array_values(array_unique(
                preg_split('//u', $motMystere, -1, PREG_SPLIT_NO_EMPTY)
            ));
            $message = "gagner";
        } else {
            $nbErreur++;
            $message = "Mauvais mot";
        }
    }

    $_SESSION['nbErreur'] = $nbErreur;
    $_SESSION['lettresTrouvees'] = $lettresTrouvees;
    $_SESSION['motsProposes'] = $motsProposes;
    $_SESSION['message'] = $message;
}

// Construction du mot affiché
$motAffiche = '';
foreach (preg_split('//u', $motMystere, -1, PREG_SPLIT_NO_EMPTY) as $lettre) {
    if (in_array($lettre, $lettresTrouvees)) {
        $motAffiche .= $lettre;
    } else {
        $motAffiche .= '_';
    }
}

// Vérification de l'état du jeu
$motEstTrouve = ($motAffiche === $motMystere);
$gameOver = ($nbErreur >= NBR_CHANCE);

// Enregistrer le résultat dans un fichier uniquement a la fin de la partie et évite les doublons
if (($motEstTrouve || $gameOver) && !isset($_SESSION['scoreEnregistre'])) {

    if ($motEstTrouve) {
        file_put_contents(
            __DIR__ . "/score.txt",
            "Victoire - Mot : $motMystere - Erreurs : $nbErreur\n",
            FILE_APPEND
        );
    } else {
        file_put_contents(
            __DIR__ . "/score.txt",
            "Défaite - Mot : $motMystere - Erreurs : $nbErreur\n",
            FILE_APPEND
        );
    }

    $_SESSION['scoreEnregistre'] = true;
}

// Affichage des parties du corps
$partiesCorps = [
    'tete' => 1,
    'corps' => 2,
    'bras-gauche' => 3,
    'bras-droit' => 4,
    'jambe-gauche' => 5,
    'jambe-droit' => 6
];

// Masquer les parties non encore atteintes
$cssHide = '';
foreach ($partiesCorps as $partie => $niveau) {
    if ($nbErreur < $niveau) {
        $cssHide .= ".$partie { display: none; }\n";
    }
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pendu</title>
    <link rel="stylesheet" href="pendu.css">
    <style>
        <?= $cssHide ?>
    </style>
</head>
<body>

<div class="pendu">
    <div class="potence">
        <div class="base"></div>
        <div class="pilier"></div>
        <div class="barre"></div>
        <div class="corde"></div>
    </div>

    <div class="bonhomme">
        <div class="tete"></div>
        <div class="corps"></div>
        <div class="bras bras-gauche"></div>
        <div class="bras bras-droit"></div>
        <div class="jambe jambe-gauche"></div>
        <div class="jambe jambe-droit"></div>
    </div>
</div>

<div class="reponse">
<?php
echo "<p><strong>Erreurs :</strong> $nbErreur / " . NBR_CHANCE . "</p>";
echo "<p><strong>Mot :</strong> $motAffiche</p>";

// Afficher les lettres proposées (bonnes + mauvaises)
echo "<p><strong>Lettres proposées :</strong> ";
foreach ($lettresProposees as $l) {
    echo $l . " ";
}
echo "</p>";

// Afficher les mots déjà proposés
echo "<p><strong>Mots proposés :</strong> ";
foreach ($motsProposes as $m) {
    echo $m . " ";
}
echo "</p>";

// Afficher le message de retour (bonne/mauvaise lettre ou mot, lettre/mot déjà proposé)
if ($message !== '') {
    echo "<p>$message</p>";
}

// Afficher le message de fin de partie
if ($gameOver) {
    echo "<p><strong>Game Over</strong> — Mot : $motMystere</p>";
}

if ($motEstTrouve && !$gameOver) {
    echo "<p><strong>You are Win</strong></p>";
}
if (!$gameOver && !$motEstTrouve) {
?>

<!-- Formulaires de proposition de lettre et de mot, affichés uniquement si la partie n'est pas terminée -->
    <form method="post">
        <label>
            Proposer une lettre :
            <input type="text" name="lettre" maxlength="1">
        </label>
        <button type="submit">Envoyer</button>
    </form>

    <form method="post">
        <label>
            Proposer un mot :
            <input type="text" name="mot">
        </label>
        <button type="submit">Envoyer</button>
    </form>
<?php } ?>

<!-- Formulaire pour faire une nouvelle partie, toujours affiché -->
<form method="post">
    <button type="submit" name="reset">Nouvelle partie</button>
</form>
</div>

</body>
</html>
