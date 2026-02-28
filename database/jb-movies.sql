CREATE DATABASE  IF NOT EXISTS `jb-movies` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `jb-movies`;
-- MySQL dump 10.13  Distrib 8.0.38, for macos14 (x86_64)
--
-- Host: 127.0.0.1    Database: jb-movies
-- ------------------------------------------------------
-- Server version	8.0.39

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `favorites`
--

DROP TABLE IF EXISTS `favorites`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `favorites` (
  `userId` int NOT NULL,
  `movieId` int NOT NULL,
  PRIMARY KEY (`userId`,`movieId`),
  KEY `movieId` (`movieId`),
  CONSTRAINT `favorites_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`),
  CONSTRAINT `favorites_ibfk_2` FOREIGN KEY (`movieId`) REFERENCES `movies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `favorites`
--

LOCK TABLES `favorites` WRITE;
/*!40000 ALTER TABLE `favorites` DISABLE KEYS */;
/*!40000 ALTER TABLE `favorites` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `movies`
--

DROP TABLE IF EXISTS `movies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `movies` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `year` int NOT NULL,
  `genre` varchar(100) NOT NULL,
  `director` varchar(255) NOT NULL,
  `rating` decimal(2,1) NOT NULL,
  `description` text,
  `imageName` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `movies`
--

LOCK TABLES `movies` WRITE;
/*!40000 ALTER TABLE `movies` DISABLE KEYS */;
INSERT INTO `movies` VALUES (1,'The Shawshank Redemption',1994,'Drama','Frank Darabont',9.3,'A\n  banker convicted of uxoricide forms a friendship over a quarter century with a\n   hardened convict, while maintaining his innocence and trying to remain\n  hopeful through simple compassion.','TheShawshankRedemption.webp'),(2,'The Godfather',1972,'Crime','Francis Ford Coppola',9.2,'The aging\n  patriarch of an organized crime dynasty transfers control of his clandestine\n  empire to his reluctant youngest son.','TheGodfather.webp'),(3,'The Dark Knight',2008,'Action','Christopher Nolan',9.0,'When a\n  menace known as the Joker wreaks havoc and chaos on the people of Gotham,\n  Batman must accept one of the greatest psychological and physical tests of his\n   ability to fight injustice.','TheDarkKnight.jpg'),(4,'Inception',2010,'Sci-Fi','Christopher Nolan',8.8,'A thief who steals\n   corporate secrets through the use of dream-sharing technology is given the\n  inverse task of planting an idea into the mind of a C.E.O.','Inception.jpg'),(5,'Pulp Fiction',1994,'Crime','Quentin Tarantino',8.9,'The lives of two\n   mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits\n  intertwine in four tales of violence and redemption.','PulpFiction.jpg'),(6,'Forrest Gump',1994,'Drama','Robert Zemeckis',8.8,'The history of the\n   United States from the 1950s to the 70s unfolds from the perspective of an\n  Alabama man with an IQ of 75, who yearns to be reunited with his childhood\n  sweetheart.','ForrestGump.jpg'),(7,'The Matrix',1999,'Sci-Fi','Lana Wachowski',8.7,'When a beautiful\n  stranger leads computer hacker Neo to a forbidding underworld, he discovers\n  the shocking truth -- the life he knows is the elaborate deception of an evil\n  cyber-intelligence.','TheMatrix.png'),(8,'Interstellar',2014,'Sci-Fi','Christopher Nolan',8.7,'When Earth\n  becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked to\n  pilot a spacecraft, along with a team of researchers, to find a new planet for\n   humans.','Interstellar.jpg'),(9,'Gladiator',2000,'Action','Ridley Scott',8.5,'A former Roman General\n  sets out to exact vengeance against the corrupt emperor who murdered his\n  family and sent him into slavery.','Gladiator.png'),(10,'The Lion King',1994,'Animation','Roger Allers',8.5,'Lion prince\n  Simba and his father are targeted by his bitter uncle, who wants to ascend the\n   throne himself.','TheLionKing2.jpeg');
/*!40000 ALTER TABLE `movies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(45) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'Admin'),(2,'User');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `firstName` varchar(100) NOT NULL,
  `lastName` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(256) NOT NULL,
  `roleId` int NOT NULL DEFAULT '2',
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `roleId` (`roleId`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`roleId`) REFERENCES `roles` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (7,'Admin','User','admin@test.com','7d82a89fd85352178e5b7393e46fe30aa4a953f694a0b8701bd8c4870b7c155610ee720c9fe339e22857d7a989adf0663e20ad91c2758d74639e55367b770790',1),(8,'John','Doe','user@test.com','7d82a89fd85352178e5b7393e46fe30aa4a953f694a0b8701bd8c4870b7c155610ee720c9fe339e22857d7a989adf0663e20ad91c2758d74639e55367b770790',2);
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-01  0:17:07
