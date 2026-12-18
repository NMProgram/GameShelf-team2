using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class TradeOffer : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "TradeOffers",
                columns: table => new
                {
                    ID = table.Column<Guid>(type: "uuid", nullable: false),
                    OfferGameID = table.Column<Guid>(type: "uuid", nullable: false),
                    ReceiveGameID = table.Column<Guid>(type: "uuid", nullable: false),
                    TimeOffered = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TradeOffers", x => x.ID);
                    table.ForeignKey(
                        name: "FK_TradeOffers_Games_OfferGameID",
                        column: x => x.OfferGameID,
                        principalTable: "Games",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TradeOffers_Games_ReceiveGameID",
                        column: x => x.ReceiveGameID,
                        principalTable: "Games",
                        principalColumn: "ID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_TradeOffers_OfferGameID",
                table: "TradeOffers",
                column: "OfferGameID");

            migrationBuilder.CreateIndex(
                name: "IX_TradeOffers_ReceiveGameID",
                table: "TradeOffers",
                column: "ReceiveGameID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "TradeOffers");
        }
    }
}
