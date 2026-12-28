export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Tabs: undefined;
  SessionDetails: { sessionId: number };
  BookSession: { sessionId: number };
};

export type TabParamList = {
  Sessions: undefined;
  MyBookings: undefined;
  Profile: undefined;
};
