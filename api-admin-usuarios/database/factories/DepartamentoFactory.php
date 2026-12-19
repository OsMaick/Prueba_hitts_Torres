<?php
namespace Database\Factories;
use App\Models\Departamento;
use Illuminate\Database\Eloquent\Factories\Factory;
class DepartamentoFactory extends Factory
{
    protected $model = Departamento::class;
    public function definition()
    {
        return [
            'codigo' => strtoupper($this->faker->unique()->bothify('??##')),
            'nombre' => $this->faker->company(),
            'activo' => true,
            'idUsuarioCreacion' => 1,
        ];
    }

}