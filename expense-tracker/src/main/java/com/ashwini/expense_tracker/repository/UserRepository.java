package com.ashwini.expense_tracker.repository;

import com.ashwini.expense_tracker.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByMail(String email);
}
