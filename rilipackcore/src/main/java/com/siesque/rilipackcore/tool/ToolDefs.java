package com.siesque.rilipackcore.tool;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.siesque.rilipackcore.Rilipackcore;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.List;

public final class ToolDefs {
    private static final String MATERIALS_RESOURCE = "/rilipackcore/materials.json";
    private static final String TYPES_RESOURCE = "/rilipackcore/tool_types.json";
    private static final Gson GSON = new Gson();
    private static final Definitions DEFS = load();

    private ToolDefs() {
    }

    public static String json() {
        return DEFS.rawJson();
    }

    public static List<ToolMaterial> materials() {
        return DEFS.materials();
    }

    public static List<ToolType> types() {
        return DEFS.types();
    }

    private static Definitions load() {
        try {
            JsonArray materialsArray = readArray(MATERIALS_RESOURCE);
            JsonArray typesArray = readArray(TYPES_RESOURCE);

            List<ToolMaterial> materials = List.copyOf(
                    Arrays.asList(GSON.fromJson(materialsArray, ToolMaterial[].class)));
            List<ToolType> types = List.copyOf(
                    Arrays.asList(GSON.fromJson(typesArray, ToolType[].class)));

            JsonObject combined = new JsonObject();
            combined.add("materials", materialsArray);
            combined.add("types", typesArray);

            return new Definitions(combined.toString(), materials, types);
        } catch (Exception e) {
            throw new IllegalStateException("Failed to load tool definitions", e);
        }
    }

    private static JsonArray readArray(String resource) throws IOException {
        try (InputStream stream = ToolDefs.class.getResourceAsStream(resource)) {
            if (stream == null) {
                throw new IllegalStateException("Missing tool definition resource " + resource);
            }
            String raw = new String(stream.readAllBytes(), StandardCharsets.UTF_8);
            try {
                return JsonParser.parseString(raw).getAsJsonArray();
            } catch (RuntimeException e) {
                throw new IllegalStateException("Invalid tool definitions in " + resource, e);
            }
        }
    }

    public static String itemId(ToolType type, ToolMaterial material) {
        return type.id() + "_" + material.id();
    }

    public static String translationKey(ToolType type) {
        return "item." + Rilipackcore.MODID + ".tool." + type.id();
    }

    private record Definitions(String rawJson, List<ToolMaterial> materials, List<ToolType> types) {
    }
}
