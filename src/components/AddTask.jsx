import React from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";


export const AddTask = () => {
  return (
        <Card className="p-4 shadow-md">
            <div className="flex flex-col gap-3 sm:flex-row">
                <Input type="text" placeholder="Can phai lam gi" className="flex-1"/>
                <Button variant="gradient" size="xl" className="px-6">
                    <Plus className="size-5"/>
                    Them
                </Button>
            </div>
        </Card>
    );  
};

export default AddTask;
