-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Tempo de geração: 24/04/2025 às 21:13
-- Versão do servidor: 10.4.32-MariaDB
-- Versão do PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `bdbanco`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `clientes`
--

CREATE TABLE `clientes` (
  `id_cliente` int(11) NOT NULL,
  `nome` varchar(100) DEFAULT NULL,
  `agencia` varchar(10) DEFAULT NULL,
  `conta` varchar(10) DEFAULT NULL,
  `senha` varchar(10) DEFAULT NULL,
  `saldo` varchar(8) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `clientes`
--

INSERT INTO `clientes` (`id_cliente`, `nome`, `agencia`, `conta`, `senha`, `saldo`) VALUES
(1, 'Paulo Seca da Silva', '12345-1', '00001-1', 'seca123', '1000000'),
(2, 'Karina Toledo Juninha', '12345-1', '00002-1', 'cavalo02', '2000000'),
(3, 'Reginaldo Ovarlho do Ovo', '12345-1', '00003-1', 'ovo1', '3000000'),
(4, 'Antonio Oliveira do Cavalo', '12345-1', '00004-1', 'cavalo3', '4000000'),
(5, 'Cleberson Pix Osvaldo', '12345-1', '00005-1', 'pix12', '5000000'),
(6, 'Afonso Jacinto Klaba', '12345-1', '00006-1', 'jacinto12', '6000000'),
(7, 'Arigato Olho Orelha', '12345-1', '00007-1', 'olho40', '7000000'),
(8, 'Cavalo Anta Da Silva', '12345-1', '00008-1', 'anto12', '8000000'),
(9, 'Osvaldo Vera Da Cruz', '12345-1', '000009-1', 'cruz13', '9000000'),
(10, 'Rafael Monitor De Jesus', '12345-1', '00010-1', 'monitor14', '1000000');

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `clientes`
--
ALTER TABLE `clientes`
  ADD PRIMARY KEY (`id_cliente`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `clientes`
--
ALTER TABLE `clientes`
  MODIFY `id_cliente` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
