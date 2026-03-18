import Map "mo:core/Map";
import Set "mo:core/Set";
import Array "mo:core/Array";



actor {
  type SessionToken = Text;
  type User = Text;
  type AccessRequest = Text;

  let sessions = Map.empty<User, SessionToken>();
  let approvedUsers = Set.empty<User>();
  let accessRequests = Set.empty<AccessRequest>();

  public shared ({ caller }) func registerSession(username : Text, token : SessionToken) : async () {
    sessions.add(username, token);
  };

  public query ({ caller }) func validateSession(username : Text, token : SessionToken) : async Bool {
    switch (sessions.get(username)) {
      case (null) { false };
      case (?existingToken) { existingToken == token };
    };
  };

  public query ({ caller }) func getApprovedUsers() : async [User] {
    approvedUsers.toArray();
  };

  public shared ({ caller }) func addApprovedUser(user : User) : async () {
    approvedUsers.add(user);
  };

  public shared ({ caller }) func removeApprovedUser(user : User) : async () {
    approvedUsers.remove(user);
  };

  public query ({ caller }) func getAccessRequests() : async [AccessRequest] {
    accessRequests.toArray();
  };

  public shared ({ caller }) func addAccessRequest(request : AccessRequest) : async () {
    accessRequests.add(request);
  };

  public shared ({ caller }) func removeAccessRequest(request : AccessRequest) : async () {
    accessRequests.remove(request);
  };
};
