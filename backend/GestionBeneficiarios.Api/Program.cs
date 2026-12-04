using GestionBeneficiarios.Api.Data;
using GestionBeneficiarios.Api.Middleware;
using GestionBeneficiarios.Api.Repositories;
using GestionBeneficiarios.Api.Repositories.interfaces;
using GestionBeneficiarios.Api.Services;
using GestionBeneficiarios.Api.Services.Interfaces;

var builder = WebApplication.CreateBuilder(args);

// Registrar servicios
builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Registrar fabrica de conexiones
builder.Services.AddSingleton<SqlConnectionFactory>();

builder.Services.AddScoped<IBeneficiarioRepository, BeneficiarioRepository>();
builder.Services.AddScoped<IBeneficiarioService, BeneficiarioService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configurar Swagger
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Manejo global de excepciones
app.UseMiddleware<GlobalExceptionMiddleware>();

app.UseCors("ReactFrontend");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();

