package com.heartdisease.security;

public class UserContext {

    private static final ThreadLocal<String> UID_HOLDER = new ThreadLocal<>();

    private UserContext() {}

    public static void setUid(String uid) {
        UID_HOLDER.set(uid);
    }

    public static String getUid() {
        return UID_HOLDER.get();
    }

    public static void clear() {
        UID_HOLDER.remove();
    }
}
