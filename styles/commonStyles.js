// styles/commonStyles.js - Estilos compartidos
import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#6366f1',
  secondary: '#f97316',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#fbbf24',
  gray: '#6b7280',
  lightGray: '#f3f4f6',
  white: '#ffffff',
};

export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  headerIcon: {
    fontSize: 64,
    marginBottom: 10,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e7ff',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonSecondary: {
    backgroundColor: colors.gray,
  },
  info: {
    textAlign: 'center',
    color: colors.gray,
    marginBottom: 8,
    fontSize: 13,
  },
});

export const roleStyles = StyleSheet.create({
  roleCard: {
    borderRadius: 16,
    padding: 24,
    borderWidth: 3,
    marginBottom: 16,
  },
  impostorCard: {
    backgroundColor: '#fee2e2',
    borderColor: '#ef4444',
  },
  innocentCard: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  roleEmoji: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: 8,
  },
  roleTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  roleDetail: {
    fontSize: 14,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 4,
  },
  secretWordText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1f2937',
    marginVertical: 8,
  },
  roleHint: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 8,
  },
  teamSection: {
    backgroundColor: '#fecaca',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
  teamTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#7f1d1d',
    marginBottom: 8,
    textAlign: 'center',
  },
  teammate: {
    fontSize: 13,
    color: '#991b1b',
    marginLeft: 8,
    marginBottom: 4,
  },
});