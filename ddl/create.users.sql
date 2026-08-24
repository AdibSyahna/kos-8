CREATE TABLE IF NOT EXISTS `users` (
    `id`             INT NOT NULL AUTO_INCREMENT,
    `name`           VARCHAR(50) NOT NULL,
    `password`       VARCHAR(255) NOT NULL,
    `created_at`     INT NOT NULL,
    `updated_at`     INT NULL,
    `deleted_at`     INT NULL,
    PRIMARY KEY (`id`)
);