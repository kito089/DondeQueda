CREATE TABLE "Refresh_Tokens" (
	"idRefresh_Token" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "Refresh_Tokens_idRefresh_Token_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"Usuarios_idUsuario" integer NOT NULL,
	"token_hash" varchar(64) NOT NULL,
	"familia_id" uuid NOT NULL,
	"creado_en" timestamp with time zone DEFAULT now() NOT NULL,
	"expira_en" timestamp with time zone NOT NULL,
	"revocado_en" timestamp with time zone,
	"ultimo_uso_en" timestamp with time zone,
	CONSTRAINT "Refresh_Tokens_token_hash_unique" UNIQUE("token_hash")
);
--> statement-breakpoint
ALTER TABLE "Refresh_Tokens" ADD CONSTRAINT "Refresh_Tokens_Usuarios_idUsuario_usuarios_idUsuario_fk" FOREIGN KEY ("Usuarios_idUsuario") REFERENCES "public"."usuarios"("idUsuario") ON DELETE cascade ON UPDATE no action;