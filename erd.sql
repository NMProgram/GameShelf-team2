CREATE TABLE "Member" (
  "id" UUID PRIMARY KEY,
  "name" varchar(30) NOT NULL,
  "email" varchar UNIQUE NOT NULL,
  "password" varchar NOT NULL,
  "image" bytea
);

CREATE TABLE "MemberPermission" (
  "memberID" UUID,
  "permID" UUID,
  "access" boolean DEFAULT false,
  PRIMARY KEY ("memberID", "permID")
);

CREATE TABLE "Permission" (
  "id" UUID PRIMARY KEY,
  "type" varchar UNIQUE NOT NULL
);

CREATE TABLE "Game" (
  "id" UUID PRIMARY KEY,
  "name" varchar UNIQUE NOT NULL,
  "publisher" varchar NOT NULL,
  "releaseDate" date NOT NULL,
  "minPlayers" int NOT NULL,
  "maxPlayers" int NOT NULL,
  "description" varchar,
  "image" bytea NOT NULL
);

CREATE TABLE "GameCategory" (
  "gameID" UUID,
  "categoryID" UUID,
  PRIMARY KEY ("gameID", "categoryID")
);

CREATE TABLE "Category" (
  "id" UUID PRIMARY KEY,
  "name" varchar UNIQUE NOT NULL
);

CREATE TABLE "MemberBox" (
  "id" UUID PRIMARY KEY,
  "ownerID" int NOT NULL,
  "gameID" int NOT NULL,
  "isPublic" boolean DEFAULT true,
  "plays" int DEFAULT 0,
  "note" varchar
);

CREATE TABLE "GameSession" (
  "id" UUID PRIMARY KEY,
  "hostID" int NOT NULL,
  "title" varchar NOT NULL,
  "startTime" timestamp DEFAULT (now()),
  "place" varchar NOT NULL,
  "seatCapacity" int NOT NULL,
  "status" int DEFAULT 0
);

CREATE TABLE "SessionSignup" (
  "sessionID" UUID,
  "memberBoxID" UUID,
  "creationDate" timestamp DEFAULT (now()),
  PRIMARY KEY ("sessionID", "memberBoxID")
);

CREATE TABLE "TradeRequest" (
  "id" UUID PRIMARY KEY,
  "senderID" int NOT NULL,
  "offerGameID" int NOT NULL,
  "receiveGameID" int NOT NULL,
  "timeOffered" timestamp NOT NULL
);

CREATE TABLE "Trade" (
  "accepterID" UUID,
  "requestID" UUID,
  "timeAccepted" timestamp NOT NULL,
  PRIMARY KEY ("accepterID", "requestID")
);

CREATE TABLE "LoanRequest" (
  "id" UUID PRIMARY KEY,
  "lenderID" UUID NOT NULL,
  "loanGameID" UUID NOT NULL
);

CREATE TABLE "Loan" (
  "lendeeID" UUID,
  "requestID" UUID,
  "startTime" timestamp NOT NULL,
  "endTime" timestamp NOT NULL,
  "extendCount" int DEFAULT 0,
  "returnTime" timestamp,
  PRIMARY KEY ("lendeeID", "requestID")
);

ALTER TABLE "MemberPermission" ADD FOREIGN KEY ("memberID") REFERENCES "Member" ("id");

ALTER TABLE "MemberPermission" ADD FOREIGN KEY ("permID") REFERENCES "Permission" ("id");

ALTER TABLE "GameCategory" ADD FOREIGN KEY ("gameID") REFERENCES "Game" ("id");

ALTER TABLE "GameCategory" ADD FOREIGN KEY ("categoryID") REFERENCES "Category" ("id");

ALTER TABLE "MemberBox" ADD FOREIGN KEY ("ownerID") REFERENCES "Member" ("id");

ALTER TABLE "MemberBox" ADD FOREIGN KEY ("gameID") REFERENCES "Game" ("id");

ALTER TABLE "GameSession" ADD FOREIGN KEY ("hostID") REFERENCES "Member" ("id");

ALTER TABLE "SessionSignup" ADD FOREIGN KEY ("sessionID") REFERENCES "GameSession" ("id");

ALTER TABLE "SessionSignup" ADD FOREIGN KEY ("memberBoxID") REFERENCES "MemberBox" ("id");

ALTER TABLE "TradeRequest" ADD FOREIGN KEY ("senderID") REFERENCES "Member" ("id");

ALTER TABLE "TradeRequest" ADD FOREIGN KEY ("offerGameID") REFERENCES "Game" ("id");

ALTER TABLE "TradeRequest" ADD FOREIGN KEY ("receiveGameID") REFERENCES "Game" ("id");

ALTER TABLE "Trade" ADD FOREIGN KEY ("accepterID") REFERENCES "Member" ("id");

ALTER TABLE "Trade" ADD FOREIGN KEY ("requestID") REFERENCES "TradeRequest" ("id");

ALTER TABLE "LoanRequest" ADD FOREIGN KEY ("lenderID") REFERENCES "Member" ("id");

ALTER TABLE "LoanRequest" ADD FOREIGN KEY ("loanGameID") REFERENCES "Game" ("id");

ALTER TABLE "Loan" ADD FOREIGN KEY ("lendeeID") REFERENCES "Member" ("id");

ALTER TABLE "Loan" ADD FOREIGN KEY ("requestID") REFERENCES "LoanRequest" ("id");

