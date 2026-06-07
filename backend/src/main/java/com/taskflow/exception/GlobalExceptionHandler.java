package com.taskflow.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleResourceNotFoundException(ResourceNotFoundException exception) {
        Map<String, Object> errorMap = new HashMap<>();
        errorMap.put("error", "Not Found");
        errorMap.put("message", exception.getMessage());
        errorMap.put("status", HttpStatus.NOT_FOUND.value());
        return new ResponseEntity<>(errorMap, HttpStatus.NOT_FOUND);
    }
}
