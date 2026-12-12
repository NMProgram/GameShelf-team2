using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class FixDeleteCascade2 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_SessionSignups_GameSessions_SessionID",
                table: "SessionSignups");

            migrationBuilder.DropForeignKey(
                name: "FK_SessionSignups_Games_BroughtGameID",
                table: "SessionSignups");

            migrationBuilder.AddForeignKey(
                name: "FK_SessionSignups_GameSessions_SessionID",
                table: "SessionSignups",
                column: "SessionID",
                principalTable: "GameSessions",
                principalColumn: "ID",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_SessionSignups_Games_BroughtGameID",
                table: "SessionSignups",
                column: "BroughtGameID",
                principalTable: "Games",
                principalColumn: "ID",
                onDelete: ReferentialAction.SetNull);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_SessionSignups_GameSessions_SessionID",
                table: "SessionSignups");

            migrationBuilder.DropForeignKey(
                name: "FK_SessionSignups_Games_BroughtGameID",
                table: "SessionSignups");

            migrationBuilder.AddForeignKey(
                name: "FK_SessionSignups_GameSessions_SessionID",
                table: "SessionSignups",
                column: "SessionID",
                principalTable: "GameSessions",
                principalColumn: "ID");

            migrationBuilder.AddForeignKey(
                name: "FK_SessionSignups_Games_BroughtGameID",
                table: "SessionSignups",
                column: "BroughtGameID",
                principalTable: "Games",
                principalColumn: "ID");
        }
    }
}
