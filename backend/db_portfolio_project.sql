-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Feb 22, 2026 at 01:13 AM
-- Server version: 8.0.30
-- PHP Version: 8.3.9

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_portfolio_project`
--

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `id` int NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `project_type` varchar(50) DEFAULT NULL,
  `message` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `messages`
--

INSERT INTO `messages` (`id`, `name`, `email`, `project_type`, `message`, `created_at`) VALUES
(1, 'Akbar', 'akbar@gmail.com', 'Mobile', 'hallo', '2025-12-13 03:41:20');

-- --------------------------------------------------------

--
-- Table structure for table `profile`
--

CREATE TABLE `profile` (
  `id` int NOT NULL,
  `full_name` varchar(100) DEFAULT NULL,
  `role` varchar(100) DEFAULT NULL,
  `bio` text,
  `hero_image` varchar(255) DEFAULT NULL,
  `cv_link` varchar(255) DEFAULT NULL,
  `instagram_link` varchar(255) DEFAULT NULL,
  `github_link` varchar(255) DEFAULT NULL,
  `linkedin_link` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `profile`
--

INSERT INTO `profile` (`id`, `full_name`, `role`, `bio`, `hero_image`, `cv_link`, `instagram_link`, `github_link`, `linkedin_link`) VALUES
(1, 'Muhammad Akbar Firdaus', 'Web Development & Software Engineering', 'Saya adalah mahasiswa Informatika yang memiliki minat besar di bidang Web Development dan pengembangan sistem berbasis teknologi. Berpengalaman dalam membangun aplikasi web modern, sistem informasi, serta integrasi API. Terbiasa menggunakan teknologi frontend dan backend untuk menciptakan solusi digital yang fungsional, efisien, dan user-friendly.\r\n\r\nSaya aktif mengembangkan proyek mandiri maupun tim, serta terus belajar mengikuti perkembangan teknologi, khususnya pada Next.js, Tailwind CSS, Laravel, dan JavaScript.', 'http://localhost:5000/uploads/1765545785770.jpeg', '', 'https://www.instagram.com/_akbarfrds_/', 'https://github.com/abayyydev', 'https://github.com/abayyydev');

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text,
  `image_url` varchar(255) DEFAULT NULL,
  `demo_link` varchar(255) DEFAULT NULL,
  `repo_link` varchar(255) DEFAULT NULL,
  `tech_stack` json DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`id`, `title`, `description`, `image_url`, `demo_link`, `repo_link`, `tech_stack`, `created_at`) VALUES
(2, 'Kepoo', '--', 'http://localhost:5000/uploads/1765484716888.png', '', '', '[{\"name\": \"PHP\", \"color\": \"#000000\", \"percentage\": \"100\"}]', '2025-12-11 20:25:16'),
(3, 'Apa aja dong', 'heeh', 'http://localhost:5000/uploads/1765485221731.png', 'ukmelrahma.my.id', 'kad', '[{\"name\": \"php\", \"color\": \"#a60707\", \"percentage\": \"80\"}, {\"name\": \"kepo\", \"color\": \"#000000\", \"percentage\": \"20\"}]', '2025-12-11 20:33:41');

-- --------------------------------------------------------

--
-- Table structure for table `skills`
--

CREATE TABLE `skills` (
  `id` int NOT NULL,
  `name` varchar(50) DEFAULT NULL,
  `icon` varchar(255) DEFAULT NULL,
  `category` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `skills`
--

INSERT INTO `skills` (`id`, `name`, `icon`, `category`, `created_at`) VALUES
(3, 'Next.Js', 'http://localhost:5000/uploads/1765597604532.svg', 'Frontend', '2025-12-13 03:46:44'),
(5, 'PHP', 'http://localhost:5000/uploads/1765597879068.png', 'Backend', '2025-12-13 03:51:19'),
(6, 'Node.Js', 'http://localhost:5000/uploads/1765597896723.png', 'Backend', '2025-12-13 03:51:36'),
(7, 'Express.Js', 'http://localhost:5000/uploads/1765597914160.png', 'Backend', '2025-12-13 03:51:54'),
(8, 'Javascript', 'http://localhost:5000/uploads/1765597933687.jpg', 'Frontend', '2025-12-13 03:52:13'),
(9, 'Tailwind', 'http://localhost:5000/uploads/1765598068884.jpg', 'Frontend', '2025-12-13 03:54:28'),
(10, 'Bootstrap', 'http://localhost:5000/uploads/1765598087686.png', 'Frontend', '2025-12-13 03:54:47'),
(11, 'HTML', 'http://localhost:5000/uploads/1765598098154.png', 'Frontend', '2025-12-13 03:54:58'),
(12, 'CSS', 'http://localhost:5000/uploads/1765598106957.png', 'Frontend', '2025-12-13 03:55:07');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`) VALUES
(1, 'admin', '$2b$10$Sa0MjoBOlY.Rfeh6nIiv9um7kgznUgmgBCabR9U7jIt2a/ZDcXy/6');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `profile`
--
ALTER TABLE `profile`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `skills`
--
ALTER TABLE `skills`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `profile`
--
ALTER TABLE `profile`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `skills`
--
ALTER TABLE `skills`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
