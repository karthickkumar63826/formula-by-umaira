CREATE TABLE `users` (
	`id` char(36) NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(255) NOT NULL,
	`phone` varchar(20),
	`password` varchar(255) NOT NULL,
	`role` enum('ADMIN','USER') NOT NULL DEFAULT 'USER',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `webinars` (
	`id` char(36) NOT NULL,
	`title` varchar(200) NOT NULL,
	`slug` varchar(200) NOT NULL,
	`seo_title` varchar(255),
	`seo_description` varchar(500),
	`seo_keywords` json,
	`image` json,
	`status` enum('DRAFT','PUBLISHED','COMPLETED','ARCHIVED') NOT NULL DEFAULT 'DRAFT',
	`price` decimal(10,2) NOT NULL DEFAULT '0.00',
	`currency` varchar(3) NOT NULL DEFAULT 'INR',
	`seat_limit` int,
	`start_at` timestamp NOT NULL,
	`duration_minutes` int NOT NULL,
	`timezone` varchar(50) NOT NULL DEFAULT 'Asia/Kolkata',
	`streaming_platform` varchar(50),
	`meeting_url` varchar(1000),
	`content` json NOT NULL,
	`created_by` char(36) NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `webinars_id` PRIMARY KEY(`id`),
	CONSTRAINT `webinars_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
ALTER TABLE `webinars` ADD CONSTRAINT `webinars_created_by_users_id_fk` FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `webinars_status_idx` ON `webinars` (`status`);--> statement-breakpoint
CREATE INDEX `webinars_start_at_idx` ON `webinars` (`start_at`);--> statement-breakpoint
CREATE INDEX `webinars_created_by_idx` ON `webinars` (`created_by`);