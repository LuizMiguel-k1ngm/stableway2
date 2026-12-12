import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const colors = {
  background: "#F5F7F6",
  ink: "#172A26",
  muted: "#77827E",
  green: "#087F5B",
  white: "#FFFFFF",
  line: "#E5EAE7",
};

const actions = ["Pix", "Transferir", "Pagar"];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>s</Text>
            </View>
            <Text style={styles.brandName}>Stable way</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.replace("/")}
              style={({ pressed }) => [
                styles.logoutButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.logoutText}>Sair</Text>
            </Pressable>
          </View>
          <Text style={styles.greeting}>Olá, bem-vindo de volta</Text>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>SALDO DISPONÍVEL</Text>
          <Text style={styles.balanceValue}>R$ 0,00</Text>
          <Text style={styles.balanceNote}>Seu saldo atual</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Acessos rápidos</Text>
          <View style={styles.actions}>
            {actions.map((action) => (
              <View key={action} style={styles.action}>
                <View style={styles.actionIcon}>
                  <Text style={styles.actionInitial}>{action.charAt(0)}</Text>
                </View>
                <Text style={styles.actionLabel}>{action}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Últimas movimentações</Text>
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Tudo tranquilo por aqui</Text>
            <Text style={styles.emptyDescription}>
              Suas movimentações aparecerão nesta área.
            </Text>
          </View>
        </View>

        <Text style={styles.disclaimer}>
          Protótipo visual · Sem dados reais
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    padding: 24,
    paddingBottom: 40,
    gap: 28,
  },
  header: {
    gap: 24,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoutButton: {
    minWidth: 44,
    minHeight: 44,
    marginLeft: "auto",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  logoutText: {
    color: colors.green,
    fontSize: 14,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.7,
  },
  brandMark: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    backgroundColor: colors.green,
  },
  brandMarkText: {
    color: colors.white,
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 28,
  },
  brandName: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: -0.8,
  },
  greeting: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: "600",
  },
  balanceCard: {
    minHeight: 170,
    justifyContent: "center",
    padding: 24,
    borderRadius: 22,
    backgroundColor: colors.green,
  },
  balanceLabel: {
    color: "#D5F0E6",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  balanceValue: {
    marginTop: 12,
    color: colors.white,
    fontSize: 34,
    fontWeight: "700",
    letterSpacing: -1,
  },
  balanceNote: {
    marginTop: 8,
    color: "#D5F0E6",
    fontSize: 13,
  },
  section: {
    gap: 16,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "700",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  action: {
    flex: 1,
    minHeight: 104,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 16,
    backgroundColor: colors.white,
  },
  actionIcon: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    backgroundColor: "#E1F2EA",
  },
  actionInitial: {
    color: colors.green,
    fontSize: 17,
    fontWeight: "700",
  },
  actionLabel: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "600",
  },
  emptyState: {
    alignItems: "center",
    gap: 8,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 16,
    backgroundColor: colors.white,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  emptyDescription: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: "center",
  },
  disclaimer: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
  },
});
