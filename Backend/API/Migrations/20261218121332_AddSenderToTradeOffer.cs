using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class AddSenderToTradeOffer : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<Guid>(
                name: "SenderID",
                table: "TradeOffers",
                type: "uuid",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.CreateIndex(
                name: "IX_TradeOffers_SenderID",
                table: "TradeOffers",
                column: "SenderID");

            migrationBuilder.AddForeignKey(
                name: "FK_TradeOffers_Members_SenderID",
                table: "TradeOffers",
                column: "SenderID",
                principalTable: "Members",
                principalColumn: "ID",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_TradeOffers_Members_SenderID",
                table: "TradeOffers");

            migrationBuilder.DropIndex(
                name: "IX_TradeOffers_SenderID",
                table: "TradeOffers");

            migrationBuilder.DropColumn(
                name: "SenderID",
                table: "TradeOffers");
        }
    }
}
