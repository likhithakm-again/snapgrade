package sg.service;

import sg.model.SnapGradeSession;
import sg.model.User;

/**
 * Runs in the background and checks every 30 seconds if the
 * current user has new reviews on their snippets.
 *
 * Module 4 — Multithreading: daemon thread, thread priorities,
 *             inter-thread communication via volatile flag.
 */
public class NotificationThread extends Thread {

    private final SnapGradeSession session;
    private volatile String currentUsername;   // volatile = safe cross-thread read
    private volatile boolean running;
    private final int checkIntervalSeconds;

    public NotificationThread(SnapGradeSession session, int checkIntervalSeconds) {
        this.session               = session;
        this.checkIntervalSeconds  = checkIntervalSeconds;
        this.running               = true;
        setDaemon(true);                       // dies when main thread dies
        setPriority(Thread.MIN_PRIORITY);      // low priority — background task
        setName("SnapGrade-NotificationThread");
    }

    public void setCurrentUser(String username) {
        this.currentUsername = username;
    }

    public void stopThread() {
        this.running = false;
        this.interrupt();   // wake up if sleeping
    }

    @Override
    public void run() {
        while (running) {
            try {
                Thread.sleep(checkIntervalSeconds * 1000L);
                checkNotifications();
            } catch (InterruptedException e) {
                // expected when stopThread() is called — exit cleanly
                Thread.currentThread().interrupt();
                break;
            }
        }
    }

    private synchronized void checkNotifications() {
        if (currentUsername == null) return;
        User user = session.getUser(currentUsername);
        if (user != null && user.getNotificationCount() > 0) {
            System.out.println("\n  🔔  You have " + user.getNotificationCount()
                    + " new review(s) on your snippet(s)! "
                    + "Check [3] View my feedback.\n> ");
        }
    }
}
