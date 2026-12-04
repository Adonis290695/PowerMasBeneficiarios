
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;

namespace GestionBeneficiarios.Api.Middleware;

public class GlobalExceptionMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<GlobalExceptionMiddleware> _logger;

    public GlobalExceptionMiddleware(
        RequestDelegate next,
        ILogger<GlobalExceptionMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            if (context.Response.HasStarted)
                throw;

            var sqlException = ObtenerSqlException(ex);

            _logger.LogError(
                ex,
                "Error no controlado. TraceId: {TraceId}",
                context.TraceIdentifier
            );

            if (sqlException != null)
            {
                _logger.LogWarning(
                    "SQL ERROR NUMBER: {Number} | MESSAGE: {Message}",
                    sqlException.Number,
                    sqlException.Message
                );
            }

            await HandleExceptionAsync(
                context,
                sqlException ?? ex
            );
        }
    }

    private static SqlException? ObtenerSqlException(Exception ex)
    {
        for (Exception? actual = ex;
             actual != null;
             actual = actual.InnerException)
        {
            if (actual is SqlException sqlException)
                return sqlException;
        }

        return null;
    }

    private static async Task HandleExceptionAsync(
        HttpContext context,
        Exception exception)
    {
        var (statusCode, title, detail) = exception switch
        {
            // DOCUMENTO DUPLICADO AL REGISTRAR O ACTUALIZAR
            SqlException sqlEx when sqlEx.Number == 50009 ||
                                    sqlEx.Number == 50019 =>
            (
                StatusCodes.Status409Conflict,
                "Conflicto de datos",
                "Este documento ya existe."
            ),

            // BENEFICIARIO NO ENCONTRADO
            SqlException sqlEx when sqlEx.Number == 50010 ||
                                    sqlEx.Number == 50020 =>
            (
                StatusCodes.Status404NotFound,
                "Recurso no encontrado",
                sqlEx.Message
            ),

            // VALIDACIONES AL REGISTRAR Y ACTUALIZAR
            SqlException sqlEx when IsBusinessValidationError(sqlEx.Number) =>
            (
                StatusCodes.Status400BadRequest,
                "Datos inválidos",
                sqlEx.Message
            ),

            // CUALQUIER OTRO ERROR
            _ =>
            (
                StatusCodes.Status500InternalServerError,
                "Error interno del servidor",
                "Ha ocurrido un error inesperado. Intente nuevamente más tarde."
            )
        };

        context.Response.Clear();
        context.Response.StatusCode = statusCode;
        context.Response.ContentType = "application/problem+json";

        var problemDetails = new ProblemDetails
        {
            Status = statusCode,
            Title = title,
            Detail = detail,
            Instance = context.Request.Path
        };

        problemDetails.Extensions["traceId"] =
            context.TraceIdentifier;

        await context.Response.WriteAsJsonAsync(problemDetails);
    }

    private static bool IsBusinessValidationError(int number)
    {
        return number == 500001 ||
               number == 50001 ||
               (number >= 50002 && number <= 50008) ||
               (number >= 50011 && number <= 50018);
    }
}
