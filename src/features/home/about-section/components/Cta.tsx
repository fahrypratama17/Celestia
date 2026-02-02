import Button from "@/shared/components/Button";

const Cta = () => {
  return (
    <div className="w-3/4">
      <div>
        <h1>Ready to Go Deeper into Space?</h1>
        <p>
          Create an account to explore deeper planetary insights, detailed
          observations, and the hidden layers of our solar system.
        </p>
      </div>
      <div className="flex items-center gap-4 pt-6">
        <Button
          text={"Create an Account"}
          icon={"/assets/account.svg"}
          className={"primary-btn flex items-center gap-4 rounded-lg"}
        />
        <Button
          text={"Already a member? Sign In"}
          icon={"/assets/enter.svg"}
          className={"secondary-btn flex items-center gap-4 rounded-lg italic"}
        />
      </div>
    </div>
  );
};

export default Cta;
