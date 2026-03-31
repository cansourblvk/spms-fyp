'use client';

import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import {  Panel } from "../components/ui";
import { generateLetterPDF } from "../utils/pdfGenerator";

export default function NotificationsPage({ profile, onLogout }) {
  const [notifications, setNotifications] = useState([]);

  // 🔥 FETCH NOTIFICATIONS
  const fetchNotifications = async () => {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user?.id) return;

    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setNotifications(data || []);
  };

  // 🔥 DOWNLOAD LETTER
  const downloadLetter = async (notif) => {
    try {
      // 1. get request
      const { data: request, error: reqErr } = await supabase
        .from("requests")
        .select("*")
        .eq("id", notif.letter_request_id)
        .single();

      if (reqErr) throw reqErr;

      // 2. get profile
      const { data: profileData, error: profErr } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", request.user_id)
        .single();

      if (profErr) throw profErr;

      // 3. generate PDF
      generateLetterPDF(request, profileData);

    } catch (err) {
  console.error("DOWNLOAD ERROR FULL:", err);
  alert(err.message || "Download failed");
}
  };

  // 🔥 MARK AS READ (optional but good)
  const markAsRead = async (id) => {
    await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("id", id);

    fetchNotifications();
  };

  // 🔥 LOAD DATA
  useEffect(() => {
    fetchNotifications();
  }, []);

 return (
  <Panel title="Notifications">
    {notifications.length === 0 ? (
      <div>No notifications yet</div>
    ) : (
      notifications.map(n => (
        <div key={n.id}>
          <b>{n.title}</b>
          <div>{n.message}</div>

          {n.type === "letter_ready" && (
            <button onClick={() => downloadLetter(n)}>
              Download Letter
            </button>
          )}
        </div>
      ))
    )}
  </Panel>
);
}