<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
class User extends Authenticatable
{
    use HasApiTokens, HasFactory;
    protected $fillable = [
    'usuario',
    'primerNombre',
    'segundoNombre',
    'primerApellido',
    'segundoApellido',
    'idDepartamento',
    'idCargo',
    'telefono',
    'email',
    'password',
];
    protected $hidden = ['password','remember_token'];
    public function departamento() { return $this->belongsTo(Departamento::class, 'idDepartamento'); }
    public function cargo()         { return $this->belongsTo(Cargo::class, 'idCargo'); }
    
}