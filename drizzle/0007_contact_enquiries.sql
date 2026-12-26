CREATE TABLE `contact_enquiries` (
  `id` char(36) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `enquiry` text NOT NULL,
  `status` enum('NEW','CONTACTED','CLOSED') NOT NULL DEFAULT 'NEW',
  `created_at` timestamp NOT NULL DEFAULT (now()),
  `updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `contact_enquiries_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `contact_enquiries_status_idx` ON `contact_enquiries` (`status`);
--> statement-breakpoint
CREATE INDEX `contact_enquiries_email_idx` ON `contact_enquiries` (`email`);
