CREATE TABLE `enquiries` (
	`id` char(36) NOT NULL,
	`webinar_id` char(36),
	`full_name` varchar(150) NOT NULL,
	`whatsapp_number` varchar(20) NOT NULL,
	`message` text NOT NULL,
	`source` varchar(100),
	`status` enum('NEW','CONTACTED','CLOSED') NOT NULL DEFAULT 'NEW',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `enquiries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `payments` RENAME COLUMN `phonepe_order_id` TO `razorpay_order_id`;--> statement-breakpoint
DROP INDEX `payments_phonepe_order_id_idx` ON `payments`;--> statement-breakpoint
ALTER TABLE `webinars` MODIFY COLUMN `theme` varchar(20) NOT NULL DEFAULT 'DEFAULT';--> statement-breakpoint
ALTER TABLE `enquiries` ADD CONSTRAINT `enquiries_webinar_id_webinars_id_fk` FOREIGN KEY (`webinar_id`) REFERENCES `webinars`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `enquiries_webinar_id_idx` ON `enquiries` (`webinar_id`);--> statement-breakpoint
CREATE INDEX `enquiries_status_idx` ON `enquiries` (`status`);--> statement-breakpoint
CREATE INDEX `enquiries_whatsapp_number_idx` ON `enquiries` (`whatsapp_number`);--> statement-breakpoint
CREATE INDEX `payments_razorpay_order_id_idx` ON `payments` (`razorpay_order_id`);