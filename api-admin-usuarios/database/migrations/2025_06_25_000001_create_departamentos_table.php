<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('departamentos', function (Blueprint $table) {
            $table->id();
            $table->string('codigo', 15)->unique();
            $table->string('nombre', 120);
            $table->boolean('activo')->default(true);
            $table->unsignedBigInteger('idUsuarioCreacion')->nullable();
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('departamentos'); }
};