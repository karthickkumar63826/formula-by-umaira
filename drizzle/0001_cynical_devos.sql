ALTER TABLE `webinars` ADD `whatsapp_community_link` varchar(1000);--> statement-breakpoint
ALTER TABLE `webinars` DROP COLUMN `streaming_platform`;--> statement-breakpoint
ALTER TABLE `webinars` DROP COLUMN `meeting_url`;