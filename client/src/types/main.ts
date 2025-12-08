export interface IUser {
  id: number
  login: string
  email: string
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  user: IUser
  accessToken: string
  refreshToken: string
}

export interface AuthStart {
  tempUserId: number
  resendCooldown: string
  message: string
}

export interface ITab {
  color: string
  createdAt: string
  id: number
  name: string
  updatedAt: string
  userId: number
}

export interface ICard {
  createdAt: string
  currentPart: number
  description: string
  id: number
  poster: string
  rating: number
  tabId: number
  title: string
  totalParts: number
  updatedAt: string
  userId: number
}
