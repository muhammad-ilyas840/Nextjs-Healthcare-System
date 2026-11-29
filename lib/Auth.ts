import jwt, { JwtPayload } from "jsonwebtoken";

type UserRole = "Patient" | "Doctor";

interface AuthenticatedUser extends JwtPayload {
  id: string;
  role: UserRole;
}

interface PatientUser extends AuthenticatedUser {
  role: "Patient";
}

interface DoctorUser extends AuthenticatedUser {
  role: "Doctor";
}

export function ensureAuthenticated(token: string | undefined | null): AuthenticatedUser | null {
    if (!token) {
        return null;
    }
    
    try {
        const secret = process.env.Jwt_secret;
        
        if (!secret) {
            return null;
        }
        
        const decoded = jwt.verify(token, secret);
        if (
            typeof decoded !== "object" ||
            decoded === null ||
            typeof decoded.id !== "string" ||
            (decoded.role !== "Patient" && decoded.role !== "Doctor")
        ) {
            return null;
        }
        return decoded as AuthenticatedUser;
    } catch {
        return null;
    }
}

export function isPatient(user: AuthenticatedUser | null): user is PatientUser {
    return user !== null && user.role === "Patient";
}

export function isDoctor(user: AuthenticatedUser | null): user is DoctorUser {
  return user !== null && user.role === "Doctor";
}