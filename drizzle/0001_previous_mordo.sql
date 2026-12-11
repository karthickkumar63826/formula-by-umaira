CREATE TABLE `registrations` (
	`id` char(36) NOT NULL,
	`webinar_id` char(36) NOT NULL,
	`full_name` varchar(150) NOT NULL,
	`whatsapp_number` varchar(20) NOT NULL,
	`experience_level` varchar(100),
	`goals` json,
	`status` enum('PENDING','CONFIRMED','CANCELLED') NOT NULL DEFAULT 'PENDING',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `registrations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `registrations` ADD CONSTRAINT `registrations_webinar_id_webinars_id_fk` FOREIGN KEY (`webinar_id`) REFERENCES `webinars`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `registrations_webinar_id_idx` ON `registrations` (`webinar_id`);--> statement-breakpoint
CREATE INDEX `registrations_whatsapp_number_idx` ON `registrations` (`whatsapp_number`);--> statement-breakpoint
CREATE INDEX `registrations_status_idx` ON `registrations` (`status`);