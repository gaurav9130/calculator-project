package com.example.miniproject;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(CalculatorController.class)
class CalculatorControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @ParameterizedTest
    @CsvSource({
        "ADD, 2, 3, 5",
        "SUBTRACT, 8, 3, 5",
        "MULTIPLY, 2.5, 4, 10",
        "DIVIDE, 7, 2, 3.5"
    })
    void calculatesSupportedOperations(String operator, String left, String right, String result) throws Exception {
        mockMvc.perform(post("/api/calculate")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"left":"%s","right":"%s","operator":"%s"}
                    """.formatted(left, right, operator)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.result").value(result));
    }

    @Test
    void rejectsDivisionByZero() throws Exception {
        mockMvc.perform(post("/api/calculate")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"left":"8","right":"0","operator":"DIVIDE"}
                    """))
            .andExpect(status().isBadRequest());
    }
}
