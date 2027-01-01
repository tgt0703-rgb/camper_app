require "test_helper"

class UserLoginTest < ActionDispatch::IntegrationTest
  setup do
    @user = User.create!(
      name: "テストユーザー",
      email: "login-test@example.com",
      password: "password123",
      password_confirmation: "password123"
    )
  end

  test "正しい認証情報ならログインできJWTが発行される" do
    post "/users/sign_in",
      params: {
        user: {
          email: @user.email,
          password: "password123"
        }
      },
      as: :json

    assert_response :success
    assert response.headers["Authorization"].present?
    assert_equal "ログインしました", response.parsed_body["message"]
  end

  test "間違ったパスワードではログインできない" do
    post "/users/sign_in",
      params: {
        user: {
          email: @user.email,
          password: "wrongpassword"
        }
      },
      as: :json

    assert_response :unauthorized
  end
end
