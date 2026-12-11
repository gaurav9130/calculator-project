package com.example.miniproject;

import java.math.BigDecimal;
import java.math.MathContext;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class CalculatorController {

    @PostMapping("/calculate")
    public CalculationResponse calculate(@RequestBody CalculationRequest request) {
        if (request.left() == null || request.right() == null || request.operator() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Two numbers and an operator are required.");
        }

        BigDecimal left;
        BigDecimal right;
        try {
            left = new BigDecimal(request.left());
            right = new BigDecimal(request.right());
        } catch (NumberFormatException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Both operands must be valid numbers.", exception);
        }

        BigDecimal result = switch (request.operator()) {
            case ADD -> left.add(right);
            case SUBTRACT -> left.subtract(right);
            case MULTIPLY -> left.multiply(right);
            case DIVIDE -> {
                if (right.compareTo(BigDecimal.ZERO) == 0) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cannot divide by zero.");
                }
                yield left.divide(right, MathContext.DECIMAL128);
            }
        };

        return new CalculationResponse(result.stripTrailingZeros().toPlainString());
    }

    public record CalculationRequest(String left, String right, Operator operator) {
    }

    public record CalculationResponse(String result) {
    }

    public enum Operator {
        ADD,
        SUBTRACT,
        MULTIPLY,
        DIVIDE
    }
}
