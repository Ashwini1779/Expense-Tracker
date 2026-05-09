package com.ashwini.expense_tracker.repository;

import com.ashwini.expense_tracker.model.Expense;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.time.LocalDate;
import java.util.List;

public interface ExpenseRepository extends MongoRepository<Expense,String> {
    List<Expense> findByUserId(String userId);
    List<Expense> findByUserIdAndDate(
            String userId, LocalDate date
    );
    List<Expense> findByUserIdAndDateBetween(
            String userId, LocalDate start, LocalDate end
    );
}
