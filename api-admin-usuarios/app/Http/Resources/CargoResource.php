<?php
namespace App\Http\Resources;
use Illuminate\Http\Resources\Json\JsonResource;
class CargoResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id'     => $this->id,
            'codigo' => $this->codigo,
            'nombre' => $this->nombre,
            'activo' => $this->activo,
        ];
    }
}