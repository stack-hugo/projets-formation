<?php
require_once "./db.php";

?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bibliothèque</title>
  <style>
  .row {
   border: 1px solid black;
   padding: 10px;
  }
  </style>
</head>
<body>
  <h1 style="text-align: center;text-decoration: underline;">Bibliothèque</h1>
  <h3>Liste des livres :</h3>
  <table style="border-collapse:collapse;border:1px solid black;padding:15px;">
    <tr>
      <th class ="row">Titre</th>
      <th class ="row">Auteur</th>
      <th class ="row">genre</th>
      <th class ="row">prix</th>
    </tr>

<?php
$sql = "SELECT * FROM livre limit 10";
$res= $pdo->prepare($sql);
$res->execute();
$livres = $res->fetchAll();
print_r($livres);
foreach($livres as $livre){
  echo "<tr>";
  echo "<td class='row'>".$livre['titre']."</td>";
  echo "<td class='row'>".$livre['auteur']."</td>";
  echo "<td class='row'>".$livre['genre']."</td>";
  echo "<td class='row'>".$livre['prix']."</td>";
  echo "</tr>";
}
?>

  </table>
</body>
</html>
