import express, { type NextFunction, type Request, type Response } from 'express';
import cors from 'cors';
import jwt, { type JwtHeader, type SigningKeyCallback } from 'jsonwebtoken';
import jwksRsa from 'jwks-rsa';

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

const jwksClientInstance = jwksRsa({
  jwksUri: 'http://localhost:8081/realms/nexus_ai/protocol/openid-connect/certs',
  cache: true,
  rateLimit: true
});

function getKey(header: JwtHeader, callback: SigningKeyCallback) {
  jwksClientInstance.getSigningKey(header.kid, (err, key) => {
    if (err) return callback(err);
    const signingKey = key?.getPublicKey();
    callback(null, signingKey);
  });
}

export interface KeycloakTokenPayload {
  sub: string;
  preferred_username: string;
  email?: string;
  given_name?: string;
  family_name?: string;
  realm_access?: {
    roles: string[];
  };
}

interface AuthenticatedRequest extends Request {
  user?: KeycloakTokenPayload;
}

const requireAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({message: 'Token missing or invalid'});
  }

  const token = authHeader.split(' ')[1];

  jwt.verify(
    token,
    getKey,
    {
      issuer: 'http://localhost:8081/realms/nexus_ai',
      algorithms: ['RS256']
    },
    (err, decoded) => {
      if (err) {
        return res.status(403).json({message: 'Token-Validation failed', error: err.message});
      }
      req.user = decoded as KeycloakTokenPayload;
      next();
    }
  );
};

app.get('/api/user/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const user = req.user!;

  res.json({
    id: user.sub,
    username: user.preferred_username,
    email: user.email,
    firstName: user.given_name,
    lastName: user.family_name,
    roles: user.realm_access?.roles || []
  });
});

app.listen(8080, () => {
  console.log('Backend runs on http://localhost:8080');
});