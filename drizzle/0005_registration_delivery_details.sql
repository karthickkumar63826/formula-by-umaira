ALTER TABLE `registrations` ADD `mobile_number` varchar(20);--> statement-breakpoint
ALTER TABLE `registrations` ADD `email` varchar(255);--> statement-breakpoint
ALTER TABLE `registrations` ADD `delivery_address` text;--> statement-breakpoint
ALTER TABLE `registrations` ADD `city` varchar(100);--> statement-breakpoint
ALTER TABLE `registrations` ADD `state` varchar(100);--> statement-breakpoint
ALTER TABLE `registrations` ADD `postal_code` varchar(12);--> statement-breakpoint
UPDATE `registrations` SET `mobile_number` = `whatsapp_number` WHERE `mobile_number` IS NULL OR `mobile_number` = '';--> statement-breakpoint
ALTER TABLE `registrations` MODIFY `mobile_number` varchar(20) NOT NULL;
