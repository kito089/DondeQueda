CREATE TABLE "usuarios" (
	"idUsuario" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "usuarios_idUsuario_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"nombre" varchar(100) NOT NULL,
	"correo" varchar(150) NOT NULL,
	"contra" varchar(255) NOT NULL,
	CONSTRAINT "usuarios_correo_unique" UNIQUE("correo")
);
