CREATE TABLE `aplicaciones_sistema` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nombre` varchar(255) NOT NULL,
	`version` varchar(255),
	`descripcion` text,
	`responsable` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `aplicaciones_sistema_id` PRIMARY KEY(`id`),
	CONSTRAINT `aplicaciones_sistema_nombre_unique` UNIQUE(`nombre`)
);
--> statement-breakpoint
CREATE TABLE `auditoria_log` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`action` varchar(255) NOT NULL,
	`tableName` varchar(255) NOT NULL,
	`recordId` int,
	`oldValue` text,
	`newValue` text,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `auditoria_log_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `informacion_bd` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nombre` varchar(255) NOT NULL,
	`tipo` varchar(255),
	`servidor` varchar(255),
	`descripcion` text,
	`responsable` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `informacion_bd_id` PRIMARY KEY(`id`),
	CONSTRAINT `informacion_bd_nombre_unique` UNIQUE(`nombre`)
);
--> statement-breakpoint
CREATE TABLE `infra_red_balanceo` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nombre` varchar(255) NOT NULL,
	`tipo` varchar(255),
	`ip` varchar(255),
	`descripcion` text,
	`responsable` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `infra_red_balanceo_id` PRIMARY KEY(`id`),
	CONSTRAINT `infra_red_balanceo_nombre_unique` UNIQUE(`nombre`)
);
--> statement-breakpoint
CREATE TABLE `infraestructura_servidor` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nombre` varchar(255) NOT NULL,
	`ip` varchar(255),
	`sistema_operativo` varchar(255),
	`descripcion` text,
	`responsable` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `infraestructura_servidor_id` PRIMARY KEY(`id`),
	CONSTRAINT `infraestructura_servidor_nombre_unique` UNIQUE(`nombre`)
);
--> statement-breakpoint
CREATE TABLE `negocio_sistema` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nombre` varchar(255) NOT NULL,
	`descripcion` text,
	`responsable` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `negocio_sistema_id` PRIMARY KEY(`id`),
	CONSTRAINT `negocio_sistema_nombre_unique` UNIQUE(`nombre`)
);
--> statement-breakpoint
CREATE TABLE `seguridad_bd` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nombre` varchar(255) NOT NULL,
	`tipo` varchar(255),
	`descripcion` text,
	`responsable` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `seguridad_bd_id` PRIMARY KEY(`id`),
	CONSTRAINT `seguridad_bd_nombre_unique` UNIQUE(`nombre`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','dba','analista','operador') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `users` ADD `username` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `active` int DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_username_unique` UNIQUE(`username`);--> statement-breakpoint
ALTER TABLE `auditoria_log` ADD CONSTRAINT `auditoria_log_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;