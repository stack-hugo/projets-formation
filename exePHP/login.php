<?php
session_start();
require_once "./db.php";
if(isset($_POST['pseudo']) && isset($_POST['mdp'])){
  $pseudo = $_POST['pseudo'];
  $mdp = $_POST['mdp'];

  //on recupere l'utilisateur dans la base de données
  $sql = "SELECT * FROM utilisateurs WHERE pseudo = :pseudo LIMIT 1";
  $res= $pdo->prepare($sql);
  $res->execute(['pseudo' => $pseudo]);
}
$user = $res->fetch();

if(empty($user)){
  die("pseudo ou mot de passe incorrect");
}
else{
 //on compare le mot de passe saisi avec celui de la base de données
 $dbpass = $user[0]['mot_de_passe'];
 $mdpOk = password_verify($mdp, $dbpass);
 pre($mdpOk);

  if(!$mdpOk){
    pre("pseudo ou mot de passe incorrect");

  }
else{
  //on modifie la session pour retenir le pseudo et la connection de l'utilisateur
$_SESSION['is_logged'] = true;
$_SESSION['pseudo'] = $pseudo;
header("Location: index.php");
}
}


pre($user);



  pre($_POST);

  pre("is connected");
?>


<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>connection</title>
</head>
<body>
  <h1 style="text-align: center;text-decoration: underline;">connection</h1>
  <form action="./login.php" method="post">
  <div>
  <label for="pseudo">pseudo :</label>
  <input type="text" name="pseudo" id="pseudo">
  </div>
  <div>
  <label for="mdp">mot de passe :</label>
  <input type="password" name="mdp" id="mdp">
  </div>
  <div>
  <input type="submit" value="connection">
  </div>
  </form>
</body>
</html>
