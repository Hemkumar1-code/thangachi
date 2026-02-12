import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Icons as SVG components for zero-dependency approach
const IconWallet = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
        <path d="M4 6v12c0 1.1.9 2 2 2h14v-4" />
        <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z" />
    </svg>
);

const IconChart = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
    </svg>
);

const IconSettings = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
);

const IconArrowRight = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" />
        <path d="M12 5l7 7-7 7" />
    </svg>
);

const LuxuryExperience = () => {
    const [activeTab, setActiveTab] = useState('overview');

    const navItems = [
        { id: 'overview', label: 'Overview', icon: IconWallet },
        { id: 'analytics', label: 'Analytics', icon: IconChart },
        { id: 'settings', label: 'Settings', icon: IconSettings },
    ];

    const transactionData = [
        { id: 1, name: 'Concierge Services', date: 'Today, 10:23 AM', amount: '-$2,450.00', type: 'debit' },
        { id: 2, name: 'Dividend Payout', date: 'Yesterday', amount: '+$12,890.50', type: 'credit' },
        { id: 3, name: 'Aston Martin Lease', date: 'Feb 10', amount: '-$5,200.00', type: 'debit' },
    ];

    return (
        <div style={styles.container}>
            {/* Sidebar / Navigation */}
            <motion.nav
                style={styles.sidebar}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div style={styles.logo}>APEX</div>
                <div style={styles.navLinks}>
                    {navItems.map((item) => (
                        <motion.button
                            key={item.id}
                            style={{
                                ...styles.navButton,
                                ...(activeTab === item.id ? styles.navButtonActive : {}),
                            }}
                            onClick={() => setActiveTab(item.id)}
                            whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.03)' }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <item.icon />
                            <span style={styles.navText}>{item.label}</span>
                            {activeTab === item.id && (
                                <motion.div
                                    layoutId="activeIndicator"
                                    style={styles.activeIndicator}
                                />
                            )}
                        </motion.button>
                    ))}
                </div>
                <div style={styles.userProfile}>
                    <div style={styles.avatar}>JD</div>
                    <div style={styles.userInfo}>
                        <div style={styles.userName}>J. Doe</div>
                        <div style={styles.userStatus}>Platinum</div>
                    </div>
                </div>
            </motion.nav>

            {/* Main Content Area */}
            <main style={styles.mainContent}>
                <motion.header
                    style={styles.header}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1 style={styles.pageTitle}>Portfolio</h1>
                    <div style={styles.dateDisplay}>Feb 12, 2026</div>
                </motion.header>

                <motion.div
                    style={styles.contentGrid}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Main Card - Balance */}
                    <section style={styles.balanceCard}>
                        <div style={styles.cardHeader}>
                            <span style={styles.cardLabel}>Total Balance</span>
                            <motion.button style={styles.iconButton} whileHover={{ rotate: 90 }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
                            </motion.button>
                        </div>
                        <div style={styles.balanceAmount}>
                            <motion.span
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1, delay: 0.6 }}
                            >
                                $4,285,930
                            </motion.span>
                            <span style={styles.balanceDecimal}>.54</span>
                        </div>
                        <div style={styles.balanceChange}>
                            <span style={styles.positiveChange}>+2.4%</span>
                            <span style={styles.changeLabel}>this week</span>
                        </div>
                        <div style={styles.cardActions}>
                            <button style={styles.primaryButton}>Add Funds</button>
                            <button style={styles.secondaryButton}>Transfer</button>
                        </div>
                    </section>

                    {/* Secondary Card - Asset Allocation or Stats */}
                    <section style={styles.statsCard}>
                        <div style={styles.cardHeader}>
                            <span style={styles.cardLabel}>Asset Allocation</span>
                        </div>
                        <div style={styles.chartPlaceholder}>
                            <div style={styles.barGroup}>
                                <motion.div style={{ ...styles.bar, height: '40%' }} initial={{ height: 0 }} animate={{ height: '40%' }} transition={{ duration: 1.2, delay: 0.6 }} />
                                <span style={styles.barLabel}>Cash</span>
                            </div>
                            <div style={styles.barGroup}>
                                <motion.div style={{ ...styles.bar, height: '85%' }} initial={{ height: 0 }} animate={{ height: '85%' }} transition={{ duration: 1.2, delay: 0.7 }} />
                                <span style={styles.barLabel}>Stock</span>
                            </div>
                            <div style={styles.barGroup}>
                                <motion.div style={{ ...styles.bar, height: '60%' }} initial={{ height: 0 }} animate={{ height: '60%' }} transition={{ duration: 1.2, delay: 0.8 }} />
                                <span style={styles.barLabel}>Crypto</span>
                            </div>
                            <div style={styles.barGroup}>
                                <motion.div style={{ ...styles.bar, height: '30%' }} initial={{ height: 0 }} animate={{ height: '30%' }} transition={{ duration: 1.2, delay: 0.9 }} />
                                <span style={styles.barLabel}>Gold</span>
                            </div>
                        </div>
                    </section>

                    {/* Transactions List */}
                    <section style={styles.transactionsCard}>
                        <div style={styles.cardHeader}>
                            <span style={styles.cardLabel}>Recent Transactions</span>
                            <button style={styles.viewAllButton}>View All <IconArrowRight /></button>
                        </div>
                        <div style={styles.transactionList}>
                            {transactionData.map((t, i) => (
                                <motion.div
                                    key={t.id}
                                    style={styles.transactionItem}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.8 + (i * 0.1) }}
                                >
                                    <div style={styles.transactionInfo}>
                                        <div style={styles.transactionIconBg}>{t.name[0]}</div>
                                        <div>
                                            <div style={styles.transactionName}>{t.name}</div>
                                            <div style={styles.transactionDate}>{t.date}</div>
                                        </div>
                                    </div>
                                    <div style={{ ...styles.transactionAmount, color: t.type === 'credit' ? '#4CAF50' : '#fff' }}>
                                        {t.amount}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                </motion.div>
            </main>

            {/* Background Ambience */}
            <div style={styles.ambientGlow} />
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        width: '100vw',
        height: '100vh',
        backgroundColor: '#050505',
        color: '#fff',
        fontFamily: '"Inter", sans-serif',
        overflow: 'hidden',
        position: 'relative',
    },
    sidebar: {
        width: '280px',
        height: '100%',
        padding: '40px 30px',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        zIndex: 10,
        background: 'rgba(5,5,5,0.95)',
    },
    logo: {
        fontSize: '24px',
        fontWeight: '700',
        letterSpacing: '-1px',
        marginBottom: '60px',
        background: 'linear-gradient(45deg, #fff, #888)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
    },
    navLinks: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        flex: 1,
    },
    navButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        background: 'transparent',
        border: 'none',
        color: '#888',
        cursor: 'pointer',
        borderRadius: '12px',
        fontSize: '15px',
        fontWeight: '500',
        position: 'relative',
        transition: 'color 0.3s ease',
    },
    navButtonActive: {
        color: '#fff',
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    navText: {
        position: 'relative',
        zIndex: 2,
    },
    activeIndicator: {
        position: 'absolute',
        left: 0,
        top: '50%',
        transform: 'translateY(-50%)',
        width: '3px',
        height: '16px',
        backgroundColor: '#fff',
        borderRadius: '0 4px 4px 0',
    },
    userProfile: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        paddingTop: '20px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
    },
    avatar: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #333, #111)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '14px',
        fontWeight: '600',
        border: '1px solid rgba(255,255,255,0.1)',
    },
    userInfo: {
        display: 'flex',
        flexDirection: 'column',
    },
    userName: {
        fontSize: '14px',
        fontWeight: '600',
    },
    userStatus: {
        fontSize: '12px',
        color: '#666',
    },
    mainContent: {
        flex: 1,
        padding: '40px 60px',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 5,
        overflowY: 'auto',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '50px',
    },
    pageTitle: {
        fontSize: '32px',
        fontWeight: '600',
        letterSpacing: '-0.5px',
    },
    dateDisplay: {
        color: '#666',
        fontSize: '14px',
        fontWeight: '500',
    },
    contentGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gridTemplateRows: 'auto auto',
        gap: '24px',
        flex: 1,
    },
    balanceCard: {
        gridColumn: 'span 8',
        backgroundColor: 'rgba(255,255,255,0.02)',
        borderRadius: '24px',
        padding: '40px',
        border: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '300px',
        position: 'relative',
        overflow: 'hidden',
    },
    statsCard: {
        gridColumn: 'span 4',
        backgroundColor: 'rgba(255,255,255,0.02)',
        borderRadius: '24px',
        padding: '30px',
        border: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column',
    },
    transactionsCard: {
        gridColumn: 'span 12',
        backgroundColor: 'rgba(255,255,255,0.02)',
        borderRadius: '24px',
        padding: '30px 40px',
        border: '1px solid rgba(255,255,255,0.05)',
        flex: 1,
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
    },
    cardLabel: {
        fontSize: '14px',
        color: '#888',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        fontWeight: '600',
    },
    iconButton: {
        background: 'transparent',
        border: 'none',
        color: '#666',
        cursor: 'pointer',
        padding: '5px',
    },
    balanceAmount: {
        fontSize: '64px',
        fontWeight: '300',
        letterSpacing: '-2px',
        margin: '10px 0',
        display: 'flex',
        alignItems: 'baseline',
    },
    balanceDecimal: {
        fontSize: '32px',
        color: '#666',
        marginLeft: '5px',
    },
    balanceChange: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '40px',
    },
    positiveChange: {
        color: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        padding: '4px 8px',
        borderRadius: '20px',
        fontSize: '13px',
        fontWeight: '600',
    },
    changeLabel: {
        color: '#666',
        fontSize: '13px',
    },
    cardActions: {
        display: 'flex',
        gap: '16px',
        marginTop: 'auto',
    },
    primaryButton: {
        padding: '14px 28px',
        backgroundColor: '#fff',
        color: '#000',
        border: 'none',
        borderRadius: '14px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'transform 0.2s',
    },
    secondaryButton: {
        padding: '14px 28px',
        backgroundColor: 'rgba(255,255,255,0.05)',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '14px',
        fontSize: '14px',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'background 0.2s',
    },
    chartPlaceholder: {
        flex: 1,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        padding: '20px 10px 0',
    },
    barGroup: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px',
        height: '100%',
        justifyContent: 'flex-end',
    },
    bar: {
        width: '40px',
        backgroundColor: '#333',
        borderRadius: '6px',
        minHeight: '20px',
    },
    barLabel: {
        fontSize: '12px',
        color: '#666',
    },
    viewAllButton: {
        background: 'transparent',
        border: 'none',
        color: '#666',
        fontSize: '13px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        cursor: 'pointer',
    },
    transactionList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    transactionItem: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 0',
        borderBottom: '1px solid rgba(255,255,255,0.03)',
    },
    transactionInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
    },
    transactionIconBg: {
        width: '40px',
        height: '40px',
        borderRadius: '12px',
        backgroundColor: 'rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px',
        fontWeight: '600',
        color: '#fff',
    },
    transactionName: {
        fontSize: '15px',
        fontWeight: '500',
        marginBottom: '4px',
    },
    transactionDate: {
        fontSize: '12px',
        color: '#666',
    },
    transactionAmount: {
        fontSize: '15px',
        fontWeight: '600',
    },
    ambientGlow: {
        position: 'absolute',
        top: '-20%',
        left: '-10%',
        width: '50%',
        height: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0) 70%)',
        zIndex: 1,
        pointerEvents: 'none',
    }
};

export default LuxuryExperience;
