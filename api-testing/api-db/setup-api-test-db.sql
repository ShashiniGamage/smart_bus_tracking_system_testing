CREATE DATABASE IF NOT EXISTS `api-test-db`
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `api-test-db`;

CREATE TABLE IF NOT EXISTS `Users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('admin','driver','passenger') NOT NULL,
  `phone` VARCHAR(20) DEFAULT NULL,
  `status` ENUM('pending','approved','rejected') DEFAULT 'approved',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Buses` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `bus_number` VARCHAR(20) NOT NULL,
  `type` VARCHAR(50) DEFAULT NULL,
  `capacity` INT DEFAULT NULL,
  `driver_id` INT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `average_speed` INT DEFAULT 40,
  PRIMARY KEY (`id`),
  UNIQUE KEY `bus_number` (`bus_number`),
  KEY `driver_id` (`driver_id`),
  CONSTRAINT `Buses_ibfk_1` FOREIGN KEY (`driver_id`) REFERENCES `Users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Routes` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `driver_id` INT DEFAULT NULL,
  `from_location` VARCHAR(100) NOT NULL,
  `to_location` VARCHAR(100) NOT NULL,
  `route_name` VARCHAR(200) NOT NULL,
  `status` ENUM('pending','approved','rejected') DEFAULT 'pending',
  `admin_note` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `driver_id` (`driver_id`),
  CONSTRAINT `Routes_ibfk_1` FOREIGN KEY (`driver_id`) REFERENCES `Users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Route_Stops` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `route_id` INT NOT NULL,
  `stop_name` VARCHAR(100) NOT NULL,
  `latitude` DECIMAL(10,8) DEFAULT NULL,
  `longitude` DECIMAL(10,8) DEFAULT NULL,
  `stop_order` INT NOT NULL,
  `offset_minutes` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `route_id` (`route_id`),
  CONSTRAINT `Route_Stops_ibfk_1` FOREIGN KEY (`route_id`) REFERENCES `Routes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Schedules` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `route_id` INT NOT NULL,
  `bus_id` INT DEFAULT NULL,
  `driver_id` INT DEFAULT NULL,
  `departure_time` TIME DEFAULT NULL,
  `days_of_week` SET('Mon','Tue','Wed','Thu','Fri','Sat','Sun') NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `route_id` (`route_id`),
  KEY `bus_id` (`bus_id`),
  KEY `driver_id` (`driver_id`),
  CONSTRAINT `Schedules_ibfk_1` FOREIGN KEY (`route_id`) REFERENCES `Routes` (`id`) ON DELETE CASCADE,
  CONSTRAINT `Schedules_ibfk_2` FOREIGN KEY (`bus_id`) REFERENCES `Buses` (`id`) ON DELETE CASCADE,
  CONSTRAINT `Schedules_ibfk_3` FOREIGN KEY (`driver_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Trips` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `bus_id` INT DEFAULT NULL,
  `driver_id` INT DEFAULT NULL,
  `route_id` INT DEFAULT NULL,
  `schedule_id` INT DEFAULT NULL,
  `status` ENUM('scheduled','active','delayed','completed','cancelled') DEFAULT 'scheduled',
  `current_lat` DECIMAL(10,8) DEFAULT NULL,
  `current_lng` DECIMAL(10,8) DEFAULT NULL,
  `delay_reason` VARCHAR(255) DEFAULT NULL,
  `extra_minutes` INT DEFAULT 0,
  `started_at` TIMESTAMP NULL DEFAULT NULL,
  `ended_at` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `last_ping_at` TIMESTAMP NULL DEFAULT NULL,
  `last_gps_at` DATETIME DEFAULT NULL,
  `gps_speed_ema` DECIMAL(6,2) DEFAULT NULL,
  `gps_delay_min` INT DEFAULT NULL,
  `delay_set_at` DATETIME DEFAULT NULL,
  `delay_from_order` INT DEFAULT NULL,
  `last_passed_order` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `bus_id` (`bus_id`),
  KEY `driver_id` (`driver_id`),
  KEY `route_id` (`route_id`),
  KEY `schedule_id` (`schedule_id`),
  CONSTRAINT `Trips_ibfk_1` FOREIGN KEY (`bus_id`) REFERENCES `Buses` (`id`) ON DELETE SET NULL,
  CONSTRAINT `Trips_ibfk_2` FOREIGN KEY (`driver_id`) REFERENCES `Users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `Trips_ibfk_3` FOREIGN KEY (`route_id`) REFERENCES `Routes` (`id`) ON DELETE SET NULL,
  CONSTRAINT `Trips_ibfk_4` FOREIGN KEY (`schedule_id`) REFERENCES `Schedules` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Subscriptions` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `passenger_id` INT NOT NULL,
  `trip_id` INT NOT NULL,
  `boarding_stop` VARCHAR(100) NOT NULL,
  `is_active` TINYINT(1) DEFAULT 1,
  `subscribed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `passenger_id` (`passenger_id`),
  KEY `trip_id` (`trip_id`),
  CONSTRAINT `Subscriptions_ibfk_1` FOREIGN KEY (`passenger_id`) REFERENCES `Users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `Subscriptions_ibfk_2` FOREIGN KEY (`trip_id`) REFERENCES `Trips` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ------------------------------------------------------------
--  Admin user for the Postman tests
--  Login:  admin@test.lk  /  Admin@123
-- ------------------------------------------------------------
INSERT INTO `Users` (`name`, `email`, `password`, `role`, `status`)
VALUES ('QA Admin', 'admin@test.lk',
        '$2b$10$GMQeycp5ulx.uvOM7c1ku.91sjt9S0VoOwF6.y0.ffS0omAcYgH0i',
        'admin', 'approved');

-- Check: should show 7 tables and 1 admin user
SHOW TABLES;
SELECT id, name, email, role, status FROM `Users`;
