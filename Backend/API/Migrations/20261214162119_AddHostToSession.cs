#nullable disable

namespace Backend.Migrations;

using Microsoft.EntityFrameworkCore.Migrations;

/// <inheritdoc />
public partial class AddHostToSession : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateIndex(
            name: "IX_GameSessions_HostID",
            table: "GameSessions",
            column: "HostID");

        migrationBuilder.AddForeignKey(
            name: "FK_GameSessions_Members_HostID",
            table: "GameSessions",
            column: "HostID",
            principalTable: "Members",
            principalColumn: "ID",
            onDelete: ReferentialAction.Cascade);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropForeignKey(
            name: "FK_GameSessions_Members_HostID",
            table: "GameSessions");

        migrationBuilder.DropIndex(
            name: "IX_GameSessions_HostID",
            table: "GameSessions");
    }
}
