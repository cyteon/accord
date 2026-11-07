CREATE TABLE "read_states" (
	"userId" uuid NOT NULL,
	"channelId" uuid NOT NULL,
	"lastReadMessageId" uuid NOT NULL,
	CONSTRAINT "read_states_userId_channelId_pk" PRIMARY KEY("userId","channelId")
);
--> statement-breakpoint
ALTER TABLE "read_states" ADD CONSTRAINT "read_states_userId_users_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "read_states" ADD CONSTRAINT "read_states_channelId_channels_id_fk" FOREIGN KEY ("channelId") REFERENCES "public"."channels"("id") ON DELETE cascade ON UPDATE no action;