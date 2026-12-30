import { Link } from "react-router-dom";
import AuthCard from "../../../shared/components/AuthCard";

const placeholderUser = {
  name: "Tim Nguyen",
  email: "tim@test.com",
  verified: true,
  level: "gold",
};

export default function ProfilePage() {
  return (
    <AuthCard title="My profile">
      <p>
        <strong>Name:</strong> {placeholderUser.name}
      </p>
      <p>
        <strong>Email:</strong> {placeholderUser.email}
      </p>
      <p>
        <strong>Status:</strong>{" "}
        {placeholderUser.verified ? "Verified" : "Unverified"}
      </p>
      <p>
        <strong>Level:</strong> {placeholderUser.level}
      </p>

      <p>
        <Link to="/profile/edit">Edit profile</Link> ·{" "}
        <Link to="/profile/password">Change password</Link>
      </p>
    </AuthCard>
  );
}
