package com.ashwini.expense_tracker.service;

import com.ashwini.expense_tracker.model.Expense;
import com.ashwini.expense_tracker.repository.ExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cglib.core.Local;
import org.springframework.data.mongodb.core.aggregation.DateOperators;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository repository;

    public Expense addExpense(Expense expense){
        if (expense.getDate() == null) {
            expense.setDate(LocalDate.now());
        }
        return repository.save(expense);
    }

    public List<Expense> getExpensesByUser(String userId){
        return repository.findByUserId(userId);
    }

    public void deleteExpense(String id){
        repository.deleteById(id);
    }

    public double getTotalExpenses(String userId){
        List<Expense> expenses = repository.findByUserId(userId);
        return expenses.stream()
                .mapToDouble(Expense::getAmount)
                .sum();
    }
    public double getDailyExpense(String userId){
        LocalDate today = LocalDate.now();
        return repository.findByUserIdAndDate(userId, today)
                .stream()
                .mapToDouble(Expense::getAmount)
                .sum();
    }
    public double getWeeklyExpense(String userId){
        LocalDate today = LocalDate.now();
        LocalDate startOfWeek = today.with(DayOfWeek.MONDAY);
        return repository.findByUserIdAndDateBetween(userId, startOfWeek, today)
                .stream()
                .mapToDouble(Expense::getAmount)
                .sum();
    }
    public double getMonthlyExpense(String userId){
        LocalDate today = LocalDate.now();
        LocalDate startOfMonth = today.withDayOfMonth(1);
        return repository.findByUserIdAndDateBetween(userId, startOfMonth, today)
                .stream()
                .mapToDouble(Expense::getAmount)
                .sum();
    }
}
