<?php
namespace Tests\Feature;
use Tests\TestCase;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use App\Http\Controllers\UsuarioController;
use App\Models\User;
class UsuarioBusquedaTest extends TestCase
{
    use RefreshDatabase;
    public function test_busca_por_nombre_y_apellido(): void
    {
        $this->seed();
        User::factory()->create(['primerNombre' => 'NombreUnicoPrueba', 'primerApellido' => 'ApellidoUnicoPrueba']);
        foreach (['NombreUnicoPrueba', 'ApellidoUnicoPrueba'] as $term) {
            $result = (new UsuarioController())->index(Request::create('/api/usuarios', 'GET', ['search' => $term]));
            $this->assertGreaterThan(0, $result->resource->total());
        }
    }
}
