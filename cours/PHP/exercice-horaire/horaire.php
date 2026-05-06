<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
date_default_timezone_set('Europe/Paris');
 $date="27-02-1985";
 $now=time();
 $date=strtotime($date);
 $resultat=$now-$date;
 $resultat=floor($resultat/60/60/24/365);
    echo $resultat;
?>
