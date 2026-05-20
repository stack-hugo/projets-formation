<?php



function pre($d){
    echo "<pre>";
    print_r($d);
    echo "</pre>";
}



require "connection.php";


//se lilmite le nombre de résultat à 2
$selectSql = "SELECT * FROM article";

$res=$pdo->prepare($selectSql);

$data = $res->execute();

pre($res);

//fetchAll() : Récupère toutes les lignes d'un jeu de résultats et les retourne sous forme de tableau
$data = $res->fetchAll();

pre($data);



$insertSql = "INSERT INTO article (Nom, Prix, Descr, Date_Ajout, User_ID) VALUES (:nom, :prix, :descr, :date_ajout, :user_id)";

$res=$pdo->prepare($insertSql);

$res->execute([
    "nom" => "test",
    "prix" => 125,
    "descr" => "super description",
    "date_ajout" => "2026-05-12",
    "user_id" => 1

]);

$data = $res->fetchAll();

pre($data);

$updateSql = "UPDATE article SET Prix = :prix WHERE ID = :id";

$res=$pdo->prepare($updateSql);

$res->execute([
    "prix" => 150,
    "id" => 1

]);

$deleteSql = "DELETE FROM article WHERE ID = :id";

$res=$pdo->prepare($deleteSql);

$res->execute([
    "id" => 3

]);

?>
