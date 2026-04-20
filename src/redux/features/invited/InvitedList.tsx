import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { NavBar } from "../../../components/NavBar";
import { fetchAddInvited, fetchAllInvited } from "./invitedSlice";
import { InvitedGroup } from "../../../models/invitedGroup";
import { Invited } from "../../../models/invited";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { fetchAddGroup, fetchInvited, setAddGroup } from "./invitedGroup";

export const InvitedList = () => {
  const [invitedGroup, setInvitedGroup] = useState<InvitedGroup>({
    id: 0,
    groupName: "",
    user: JSON.parse(localStorage.getItem("user") || "{}"),
  });

  const dispatch = useDispatch<AppDispatch>();
  const invitedLists = useSelector(
    (state: RootState) => state.users.user.invitedGroups
  );
  const allInvited = useSelector((state: RootState) => state.invited);
  const [invitedByList, setInvitedByList] = useState<Invited[]>([]);
  const [isOpen, setIsOpen] = useState<InvitedGroup | null>(null);
  const [isEdit, setIsEdit] = useState<InvitedGroup | null>(null);

  const [invitedDetails, setInvitedDetails] = useState<Invited>({
    id: 0,
    name: "",
    email: "",
    group: {
      id: 0,
      groupName: "",
      user: JSON.parse(localStorage.getItem("user") || "{}"),
    },
  });
  useEffect(() => {
    dispatch(fetchInvited());
    dispatch(fetchAllInvited());
    console.log(invitedByList);
  }, [dispatch, invitedDetails, invitedLists]);

  const handleCreateInvitedGroup = async () => {
    const res = await dispatch(fetchAddGroup(invitedGroup)).unwrap();
    if (res?.status === 201) {
      console.log("$$$$");
      dispatch(setAddGroup(res.data));
    }
  };

  const handleShowInviteds = (invitedCategory: InvitedGroup) => {
    setInvitedByList(
      allInvited.invited.filter(
        (invitedName: Invited) => invitedName?.group?.id === invitedCategory?.id
      )
    );
    setIsOpen(invitedCategory);
  };

  const handleOpenEdit = (invitedCategory: InvitedGroup) => {
    setIsEdit(invitedCategory);
    setInvitedDetails((prev) => ({
      ...prev,
      group: invitedCategory,
    }));
  };
  const handleAddInvited = async () => {
    console.log(invitedDetails);
    await dispatch(fetchAddInvited(invitedDetails));
    setIsEdit(null);
  };

  const handleCloseAddInvited = () => {
    setIsEdit(null);
  };

  return (
    <>
      <NavBar />
      <br />
      <br />
      <br />
      <Container maxWidth="xl" sx={{ mt: 4, width: "40vw" }}>
        <Typography variant="h4" align="center" gutterBottom>
          Invited List
        </Typography>

        <Box display="flex" gap={2} mb={4}>
          <TextField
            label="Enter Group Name"
            variant="outlined"
            fullWidth
            onChange={(e) =>
              setInvitedGroup({
                ...invitedGroup,
                groupName: e.target.value,
              })
            }
          />
          <Button
            variant="contained"
            sx={{
              backgroundColor: "black",
              color: "white",
              "&:hover": { backgroundColor: "#333" },
            }}
            onClick={handleCreateInvitedGroup}
          >
            Add Group
          </Button>
        </Box>

        {invitedLists?.map((invitedCategory: InvitedGroup) => (
          <Card key={invitedCategory.id} sx={{ mb: 3, boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6" color="black">
                Group: {invitedCategory.groupName}
              </Typography>
              <Box display="flex" gap={1} mt={2}>
                <Button
                  variant="outlined"
                  onClick={() => handleShowInviteds(invitedCategory)}
                  sx={{
                    color: "black",
                    borderColor: "black",
                    "&:hover": { backgroundColor: "#f5f5f5" },
                  }}
                >
                  Show Invited
                </Button>
                <Button
                  variant="contained"
                  sx={{
                    backgroundColor: "black",
                    color: "white",
                    "&:hover": { backgroundColor: "#333" },
                  }}
                  onClick={() => handleOpenEdit(invitedCategory)}
                >
                  Add Invited
                </Button>
              </Box>

              {isOpen === invitedCategory &&
                invitedByList?.map((invite: Invited) => (
                  <Box
                    key={invite.id}
                    sx={{
                      mt: 2,
                      p: 1,
                      border: "1px solid #ddd",
                      borderRadius: 1,
                      backgroundColor: "#fafafa",
                    }}
                  >
                    <Typography>Name: {invite.name}</Typography>
                    <Typography>Email: {invite.email}</Typography>
                  </Box>
                ))}

              {isOpen === invitedCategory && (
                <Button
                  onClick={() => setIsOpen(null)}
                  sx={{ mt: 2, color: "black" }}
                >
                  Close
                </Button>
              )}

              {isEdit === invitedCategory && (
                <Dialog open={isEdit != null} onClose={handleCloseAddInvited}>
                  <DialogTitle>Add New Invited</DialogTitle>
                  <DialogContent>
                    <TextField
                      margin="dense"
                      label="invited name"
                      type="text"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      value={invitedDetails.name}
                      onChange={(e) =>
                        setInvitedDetails((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                    />
                    <TextField
                      margin="dense"
                      label="invited email"
                      type="text"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      value={invitedDetails.email}
                      onChange={(e) =>
                        setInvitedDetails((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                    />
                  </DialogContent>
                  <DialogActions>
                    <Button onClick={handleCloseAddInvited}>Cancel</Button>
                    <Button onClick={handleAddInvited}>Add invited</Button>
                  </DialogActions>
                </Dialog>
              )}
            </CardContent>
          </Card>
        ))}
      </Container>
    </>
  );
};
