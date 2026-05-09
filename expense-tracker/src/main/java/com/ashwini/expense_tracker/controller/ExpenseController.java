package com.ashwini.expense_tracker.controller;

import com.ashwini.expense_tracker.model.Expense;
import com.ashwini.expense_tracker.service.ExpenseService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class ExpenseController {

    private final ExpenseService service;

    @PostMapping("/{userId}")
    public Expense addExpense(@PathVariable String userId,@RequestBody Expense expense){
        expense.setUserId(userId);
        return service.addExpense(expense);
    }

    @GetMapping("/{userId}")
    public List<Expense> getExpenseByUser(@PathVariable String userId){
        return service.getExpensesByUser(userId);
    }

    @DeleteMapping("/{userId}/{id}")
    public void deleteExpense(@PathVariable String userId, @PathVariable String id){
        service.deleteExpense(id);
    }

    @GetMapping("/total/{userId}")
    public double getTotalExpenses(@PathVariable String userId){
        return service.getTotalExpenses(userId);
    }

    @GetMapping("/daily/{userId}")
    public double getDailyExpenses(@PathVariable String userId){
        return service.getDailyExpense(userId);
    }

    @GetMapping("/weekly/{userId}")
    public double getWeeklyExpenses(@PathVariable String userId) {
        return service.getWeeklyExpense(userId);
    }

    @GetMapping("/monthly/{userId}")
    public double getMonthlyExpenses(@PathVariable String userId) {
        return service.getMonthlyExpense(userId);
    }

}
