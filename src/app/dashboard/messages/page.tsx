"use client";
import styles from "./messages.module.css";

export default function Messages() {
  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <div className={styles.contactsSidebar}>
        <div className={styles.sidebarHeader}>
          <h1 className={styles.sidebarTitle}>Secure Inbox</h1>
          <div className={styles.searchBox}>
            <span className={`material-symbols-outlined ${styles.searchIcon}`}>search</span>
            <input type="text" placeholder="Search conversations..." className={styles.searchInput} />
          </div>
        </div>

        <div className={styles.contactsList}>
          <div className={`${styles.contactItem} ${styles.contactActive}`}>
            <div className={`${styles.avatar} ${styles.avatarPolice}`}>IO</div>
            <div className={styles.contactInfo}>
              <div className={styles.contactName}>S.I. Ramesh Singh</div>
              <div className={styles.contactRole}>Investigating Officer (FIR #DL-9022)</div>
            </div>
          </div>

          <div className={styles.contactItem}>
            <div className={`${styles.avatar} ${styles.avatarLawyer}`}>LC</div>
            <div className={styles.contactInfo}>
              <div className={styles.contactName}>Meera Desai</div>
              <div className={styles.contactRole}>Assigned Legal Counsel</div>
            </div>
          </div>

          <div className={styles.contactItem}>
            <div className={styles.avatar} style={{ backgroundColor: '#2E7D32' }}>SA</div>
            <div className={styles.contactInfo}>
              <div className={styles.contactName}>System Alerts</div>
              <div className={styles.contactRole}>Automated Case Updates</div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className={styles.chatArea}>
        <div className={styles.chatHeader}>
          <div className={`${styles.avatar} ${styles.avatarPolice}`}>IO</div>
          <div className={styles.chatHeaderInfo}>
            <h2>S.I. Ramesh Singh</h2>
            <p>Civil Lines Division • Online</p>
          </div>
        </div>

        <div className={styles.messagesList}>
          <div className={`${styles.messageWrapper} ${styles.messageIncoming}`}>
            <div className={styles.messageBubble}>
              Namaste Rajiv. I have reviewed the initial FIR you submitted regarding the commercial encroachment. I will need a signed verification report from the site.
            </div>
            <div className={styles.messageTime}>Yesterday, 10:45 AM</div>
          </div>

          <div className={`${styles.messageWrapper} ${styles.messageOutgoing}`}>
            <div className={styles.messageBubble}>
              Good morning Inspector. I have collected the latest photographs of the site as requested. I've attached them below.
              
              <div className={styles.messageAttachment}>
                <span className={`material-symbols-outlined ${styles.attachmentIcon}`} style={{ color: 'white' }}>image</span>
                <span style={{ fontSize: '13px' }}>Site_Photographs_Evd.zip (14.8 MB)</span>
              </div>
            </div>
            <div className={styles.messageTime}>Yesterday, 11:20 AM</div>
          </div>

          <div className={`${styles.messageWrapper} ${styles.messageIncoming}`}>
            <div className={styles.messageBubble}>
              Received. These are clear. I have uploaded the official verification report to your dashboard based on these. 
              The next step is the statement recording on Sept 30. Please be present at the station at 11 AM.
            </div>
            <div className={styles.messageTime}>Today, 09:15 AM</div>
          </div>
        </div>

        <div className={styles.chatInputArea}>
          <button className={styles.attachBtn} title="Attach Document">
            <span className="material-symbols-outlined">attach_file</span>
          </button>
          <input 
            type="text" 
            placeholder="Type a secure message..." 
            className={styles.messageInput} 
          />
          <button className={styles.sendBtn}>
            <span className="material-symbols-outlined">send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
