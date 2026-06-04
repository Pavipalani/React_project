create database if not exists pro_db;
use pro_db;

create table users(
id int primary key auto_increment,
name varchar(100) not null,
email varchar(100) not null,
password varchar(255) not null
);

select * from users;