require "test_helper"

class Api::V1::HealthControllerTest < ActionDispatch::IntegrationTest
  test "hello API returns a message" do
    get "/api/v1/hello"

    assert_response :success
    assert_equal "Hello from Rails API!", JSON.parse(response.body)["message"]
  end
end
