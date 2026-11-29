export type LoginState = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
  };
};

type IUser = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    user: {
      id: string;
      name: string;
      email: string;
      activeStatus: string;
      role: string;
      createdAt: string;
      updatedAt: string;
    };
  };
};

export type NavbarProps = {
  user: IUser;
};

export type createProfileState = {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    id: string;
    image: string;
    skills: string[];
    pricing: string;
    experience: number;
    createdAt: string;
    updatedAt: string;
    userId: string;
  };
};
