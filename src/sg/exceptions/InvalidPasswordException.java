package sg.exceptions;

/**
 * Thrown when a password does not meet validation requirements or is incorrect during login.
 * Module 4 — Custom exception.
 */
public class InvalidPasswordException extends Exception {
    public InvalidPasswordException(String message) {
        super(message);
    }
}
